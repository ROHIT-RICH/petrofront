import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api/axios";

const Payment = () => {
  const navigate = useNavigate();

  const handlePaymentSuccess = async () => {
    try {
      const pendingOrder = JSON.parse(localStorage.getItem("pendingOrder"));
      if (!pendingOrder) {
        alert("No pending order found");
        navigate("/cart");
        return;
      }

      // Place the order in backend
      await api.post("/orders", pendingOrder);

      localStorage.removeItem("pendingOrder");

      navigate("/order"); // ✅ after payment, go to order page
    } catch (err) {
      console.error("Payment order creation failed", err);
      alert("Failed to create order after payment.");
    }
  };

  useEffect(() => {
    // 👉 Simulate payment success callback here
    handlePaymentSuccess();
  }, []);

  return (
    <div className="payment-page">
      <h2>Processing Payment...</h2>
    </div>
  );
};

export default Payment;
