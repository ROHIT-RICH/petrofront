import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchCart,
  updateCartItem,
  removeItemFromCart,
  clearCartItems,
} from "./Slices/cartSlice";
import { useNavigate } from "react-router-dom";
import CheckoutModal from "./CheckoutModal";
import api from "./api/axios";
import "./Cart.css";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const [selectedIds, setSelectedIds] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [razorpayReady, setRazorpayReady] = useState(false);

  // ✅ Load Razorpay SDK
  useEffect(() => {
    if (window.Razorpay) {
      setRazorpayReady(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setRazorpayReady(true);
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const getItemId = useCallback(
    (item) => item?.product?._id ?? item?.productId ?? item?._id ?? null,
    []
  );

  const selectedCartItems = useMemo(() => {
    if (!Array.isArray(cartItems)) return [];
    return cartItems.filter((it) => {
      const pid = getItemId(it);
      const inStock = Number(it.product?.stock) > 0;
      return inStock && pid && selectedIds.includes(pid);
    });
  }, [cartItems, selectedIds, getItemId]);

  const grandTotal = useMemo(
    () =>
      selectedCartItems.reduce(
        (acc, item) =>
          acc +
          (Number(item.product?.price) || 0) * (Number(item.quantity) || 0),
        0
      ),
    [selectedCartItems]
  );

  const handleQuantityChange = (item, newQty) => {
    const stock = Number(item.product?.stock) || 1;
    if (newQty > stock) newQty = stock;
    if (newQty < 1 || isNaN(newQty)) newQty = 1;
    dispatch(updateCartItem({ productId: getItemId(item), quantity: newQty }));
  };

  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate("/")}>Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="cart-wrapper">
      {/* Cart Items */}
      <div className="cart-left">
        <h2>Your Cart</h2>
        <div className="cart-items-scroll">
          {cartItems.map((item) => {
            const id = getItemId(item);
            const inStock = Number(item.product?.stock) > 0;
            const checked = id ? selectedIds.includes(id) && inStock : false;
            const imgSrc = Array.isArray(item.product?.images)
              ? item.product.images[0]
              : item.product?.images || "";

            return (
              <div
                key={id || item.product?.name}
                className={`cart-item ${inStock ? "" : "oos"}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={!inStock}
                  onChange={() =>
                    setSelectedIds((prev) =>
                      prev.includes(id)
                        ? prev.filter((x) => x !== id)
                        : [...prev, id]
                    )
                  }
                />
                <img src={imgSrc} alt={item.product?.name || "Product"} />
                <div className="cart-info">
                  <h3>{item.product?.name}</h3>
                  <p>Brand: {item.product?.brand || "N/A"}</p>
                  <p>Category: {item.product?.category || "N/A"}</p>
                  <p className={`availability ${inStock ? "in" : "out"}`}>
                    {inStock ? "In Stock" : "Out of Stock"}
                  </p>
                  <p className="price">₹{item.product?.price}</p>
                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        handleQuantityChange(item, item.quantity - 1)
                      }
                      disabled={!inStock || item.quantity <= 1}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={item.product?.stock || 1}
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(item, parseInt(e.target.value, 10))
                      }
                    />
                    <button
                      onClick={() =>
                        handleQuantityChange(item, item.quantity + 1)
                      }
                      disabled={!inStock}
                    >
                      +
                    </button>
                  </div>
                  <p className="subtotal">
                    Subtotal: ₹
                    {(Number(item.product?.price) || 0) *
                      (Number(item.quantity) || 0)}
                  </p>
                  {id && (
                    <button
                      className="remove-btn"
                      onClick={() => dispatch(removeItemFromCart(id))}
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Summary */}
      <div className="cart-right">
        <h2>Order Summary</h2>
        <p>{selectedCartItems.length} items selected</p>
        {selectedCartItems.length === 0 ? (
          <p>No items selected</p>
        ) : (
          selectedCartItems.map((item) => (
            <div key={item.product._id} className="summary-item">
              <h4>{item.product?.name}</h4>
              <p>
                {item.quantity} × ₹{item.product?.price}
              </p>
              <p>
                Subtotal: ₹
                {(Number(item.product?.price) || 0) *
                  (Number(item.quantity) || 0)}
              </p>
              <hr />
            </div>
          ))
        )}
        <h3>Grand Total: ₹{grandTotal.toFixed(2)}</h3>
        <button
          className="checkout-btn"
          disabled={selectedCartItems.length === 0 || !razorpayReady}
          onClick={() => setShowCheckout(true)}
        >
          Proceed to Checkout
        </button>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <CheckoutModal
          items={selectedCartItems}
          total={grandTotal}
          onCancel={() => setShowCheckout(false)}
          onConfirm={async (details) => {
            try {
              const itemsToOrder = selectedCartItems.map((item) => ({
                product: item.product._id,
                title: item.product?.name,
                price: item.product?.price,
                quantity: item.quantity,
              }));

              // 1️⃣ Create order but don’t clear cart yet
              const orderRes = await api.post("/orders", {
                customer: details.customer,
                address: details.address,
                items: itemsToOrder,
                total: grandTotal,
              });
              const order = orderRes.data.order;

              if (!razorpayReady) {
                alert("Razorpay SDK not loaded yet");
                return;
              }

              // 2️⃣ Create Razorpay order
              const paymentRes = await api.post("/payments/create", {
                orderId: order._id,
              });
              const { rzpOrderId, amount, currency, key } = paymentRes.data;

              const options = {
                key,
                amount,
                currency,
                order_id: rzpOrderId,
                name: "My E-Commerce",
                notes: { orderId: order._id },
                prefill: {
                  name: details.customer.name,
                  email: details.customer.email,
                  contact: details.customer.phone,
                },
                theme: { color: "#3399cc" },
                handler: async function (response) {
                  try {
                    await api.post("/payments/verify", {
                      razorpay_order_id: response.razorpay_order_id,
                      razorpay_payment_id: response.razorpay_payment_id,
                      razorpay_signature: response.razorpay_signature,
                      orderId: order._id,
                    });

                    alert("Payment successful & order placed!");
                    await dispatch(clearCartItems()); // 🟢 only here
                    await dispatch(fetchCart());
                    setShowCheckout(false);
                    navigate("/order");
                  } catch (err) {
                    console.error("Payment verification failed:", err);
                    alert("Payment succeeded but verification failed!");
                  }
                },
                modal: {
                  ondismiss: function () {
                    // ❌ Payment cancelled, don’t touch cart
                    alert("Payment was cancelled. Your cart is safe.");
                  },
                },
              };

              const rzp = new window.Razorpay(options);
              rzp.on("payment.failed", function (response) {
                console.error("Payment failed:", response.error);
                alert("Payment failed, your cart is safe.");
              });
              rzp.open();
            } catch (err) {
              console.error("Checkout error:", err);
              alert("Something went wrong while placing the order.");
            }
          }}
        />
      )}
    </div>
  );
};

export default Cart;
