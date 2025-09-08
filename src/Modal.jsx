import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItemToCart, updateCartItem } from "./Slices/Cartslice";
import "./Modal.css";

const Modal = ({ product, onClose }) => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((s) => s.cart);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [toast, setToast] = useState("");

  const displayName = product?.title ?? product?.name ?? "Product";
  const displayImage = useMemo(() => {
    if (!product) return "";
    if (Array.isArray(product.images) && product.images.length > 0) {
      return product.images[0]?.url || product.images[0];
    }
    return product.images || "";
  }, [product]);

  const inStock = Number(product?.stock) > 0;

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
    setCooldown(false);
    setToast("");
  }, [product?._id]);

  const existingItem = useMemo(() => {
    if (!items?.length || !product?._id) return undefined;
    return items.find((item) => {
      const id = item?.product?._id ?? item?.productId ?? item?._id ?? item?.id;
      return id === product._id;
    });
  }, [items, product?._id]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const handleAddToCart = async () => {
    if (!inStock) {
      showToast("This product is out of stock.");
      return;
    }
    if (submitting || added || cooldown || !product?._id) return;

    const qtyToAdd = Math.max(1, Number(quantity));
    const currentQty = existingItem?.quantity || 0;

    if (currentQty + qtyToAdd > product.stock) {
      showToast(`Cannot add more than ${product.stock} in stock.`);
      return;
    }

    setSubmitting(true);
    try {
      if (existingItem) {
        await dispatch(updateCartItem({ productId: product._id, quantity: currentQty + qtyToAdd })).unwrap();
      } else {
        await dispatch(addItemToCart({ productId: product._id, quantity: qtyToAdd })).unwrap();
      }
      setAdded(true);
      setCooldown(true);
      setTimeout(() => setCooldown(false), 1200);
    } catch (err) {
      console.error("Cart update failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuantityChange = (newQty) => {
    if (newQty > product.stock) {
      showToast(`Only ${product.stock} items in stock.`);
      setQuantity(product.stock);
    } else if (newQty < 1) {
      setQuantity(1);
    } else {
      setQuantity(newQty);
    }
  };

  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-container">
          <div className="modal-image-section">
            {displayImage ? (
              <img src={displayImage} alt={displayName} className="modal-image" />
            ) : (
              <div className="image-placeholder">No Image</div>
            )}
          </div>

          <div className="modal-details-section">
            <h2>{displayName}</h2>
            <p className="modal-price">Rs. {product.price}/-</p>
            <p><strong>Category:</strong> {product.category || "N/A"}</p>
            <p><strong>Brand:</strong> {product.brand || "N/A"}</p>
            <p><strong>Availability:</strong> {inStock ? "In Stock" : "Out of Stock"}</p>
            <p className="modal-long-desc">{product.description}</p>

            <div className="modal-bottom">
              <div className="quantity-selector">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={submitting || added || cooldown || !inStock}
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => handleQuantityChange(parseInt(e.target.value, 10))}
                  disabled={submitting || added || cooldown || !inStock}
                />
                <button
                  aria-label="Increase quantity"
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={submitting || added || cooldown || !inStock}
                >
                  +
                </button>
              </div>

              <button
                className={`add-to-cart-btn ${added ? "added" : ""}`}
                onClick={handleAddToCart}
                disabled={submitting || added || cooldown || !inStock}
                title={added ? "Added to cart" : ""}
              >
                {submitting ? "Saving..." : added ? "Added" : inStock ? "Add to Cart" : "Unavailable"}
              </button>
            </div>

            {toast && <div className="modal-toast">{toast}</div>}
            {error && <div className="error-text">Cart error: {typeof error === "string" ? error : JSON.stringify(error)}</div>}
            {status === "loading" && <div className="loading-text">Loading cart…</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
