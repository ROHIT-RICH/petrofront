import React, { useState, useEffect } from "react";
import "./CheckoutModal.css";

const CheckoutModal = ({ items, total, onCancel, onConfirm }) => {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [address, setAddress] = useState({
    line1: "",
    city: "",
    state: "",
    postalCode: "",
  });
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMode, setPaymentMode] = useState("online"); // ✅ Default to online

  // ✅ Load saved info & addresses
  useEffect(() => {
    const savedName = localStorage.getItem("userName") || "";
    const savedEmail = localStorage.getItem("userEmail") || "";
    const savedPhone = localStorage.getItem("userPhone") || "";

    setCustomer({ name: savedName, email: savedEmail, phone: savedPhone });

    const storedAddresses =
      JSON.parse(localStorage.getItem("userAddresses")) || [];
    setSavedAddresses(storedAddresses);
  }, []);

  // ✅ Handle selecting a saved address
  const handleAddressSelect = (addr) => {
    setSelectedAddress(addr);
    setAddress(addr);
  };

  // ✅ Validation before confirming order
  const handleConfirm = () => {
    if (!customer.name || !customer.email || !customer.phone) {
      alert("Please fill in your name, email, and phone number.");
      return;
    }
    if (
      !address.line1 ||
      !address.city ||
      !address.state ||
      !address.postalCode
    ) {
      alert("Please complete the shipping address.");
      return;
    }

    onConfirm({ customer, address, paymentMode });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Checkout</h2>
        <button className="close-btn" onClick={onCancel}>
          ×
        </button>

        {/* Customer Details */}
        <section className="checkout-section">
          <h3>Customer Info</h3>
          <input
            type="text"
            placeholder="Full Name"
            value={customer.name}
            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={customer.email}
            onChange={(e) =>
              setCustomer({ ...customer, email: e.target.value })
            }
          />
          <input
            type="tel"
            placeholder="Phone"
            value={customer.phone}
            onChange={(e) =>
              setCustomer({ ...customer, phone: e.target.value })
            }
          />
        </section>

        {/* Address Selection */}
        <section className="checkout-section">
          <h3>Shipping Address</h3>

          {savedAddresses.length > 0 && (
            <div className="saved-addresses">
              <p>Choose a saved address:</p>
              {savedAddresses.map((addr, idx) => (
                <div key={idx} className="saved-address">
                  <label>
                    <input
                      type="radio"
                      name="address"
                      checked={selectedAddress === addr}
                      onChange={() => handleAddressSelect(addr)}
                    />
                    {addr.line1}, {addr.city}, {addr.state} - {addr.postalCode}
                  </label>
                </div>
              ))}
            </div>
          )}

          <input
            type="text"
            placeholder="Address Line"
            value={address.line1}
            onChange={(e) => setAddress({ ...address, line1: e.target.value })}
          />
          <input
            type="text"
            placeholder="City"
            value={address.city}
            onChange={(e) => setAddress({ ...address, city: e.target.value })}
          />
          <input
            type="text"
            placeholder="State"
            value={address.state}
            onChange={(e) => setAddress({ ...address, state: e.target.value })}
          />
          <input
            type="text"
            placeholder="Postal Code"
            value={address.postalCode}
            onChange={(e) =>
              setAddress({ ...address, postalCode: e.target.value })
            }
          />
        </section>

        {/* Payment Mode */}
        <section className="checkout-section">
          <h3>Payment Method</h3>
          <label className="disabled-option">
            <input
              type="radio"
              name="payment"
              value="cod"
              checked={paymentMode === "cod"}
              disabled // 🚫 COD unavailable
              onChange={() => setPaymentMode("cod")}
            />
            Cash on Delivery (COD) <span className="unavailable">(Unavailable)</span>
          </label>
          <label>
            <input
              type="radio"
              name="payment"
              value="online"
              checked={paymentMode === "online"}
              onChange={() => setPaymentMode("online")}
            />
            Online Payment (Razorpay)
          </label>
        </section>

        {/* Order Summary */}
        <section className="checkout-section">
          <h3>Order Summary</h3>
          <div className="checkout-items">
            {items.map((item) => (
              <div key={item.product._id} className="checkout-item">
                <p>
                  {item.product?.title} × {item.quantity} = ₹
                  {(Number(item.product?.price) || 0) *
                    (Number(item.quantity) || 0)}
                </p>
              </div>
            ))}
          </div>
          <h3>Total: ₹{total.toFixed(2)}</h3>
        </section>

        <div className="checkout-actions">
          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="confirm-btn" onClick={handleConfirm}>
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
