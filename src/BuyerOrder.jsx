import React, { useEffect, useState } from "react";
import api from "./api/axios";
import "./BuyerOrder.css";

export default function BuyerOrder() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/orders/me"); // only buyer’s orders
      setOrders(data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    try {
      const { data } = await api.patch(`/orders/${orderId}/cancel`);
      alert(data.message);
      loadOrders(); // refresh orders
    } catch (err) {
      console.error("Cancel failed:", err);
      alert("Failed to cancel order.");
    }
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div className="buyer-orders">
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <p>You have no orders yet.</p>
      ) : (
        <div className="orders-list">
          
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <h3>Order #{order._id.slice(-6)}</h3>
              <p>
                <strong>Status:</strong> {order.status}
              </p>
              <p>
                <strong>Total:</strong> ₹{order.total}
              </p>
              <p>
                <strong>Payment:</strong> {order.payment?.mode}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(order.createdAt).toLocaleString()}
              </p>

              <h4>Items:</h4>
              <ul>
                {(order.items || []).map((item, idx) => (
                  <li key={idx}>
                    {item.title || "Unnamed Product"} × {item.quantity || 0} = ₹
                    {(Number(item.price) || 0) * (Number(item.quantity) || 0)}
                  </li>
                ))}
              </ul>

              <h4>Shipping Address</h4>
              <p>
                {order.address?.recipientName || "N/A"} <br />
                {order.address?.line1 || ""} <br />
                {order.address?.city || ""}, {order.address?.state || ""} -{" "}
                {order.address?.postalCode || ""} &nbsp;{" "}
                {order.address?.country || ""}
              </p>

              {/* Cancel button */}
              {order.status !== "cancelled" && (
                <button
                  className="cancel-btn"
                  onClick={() => handleCancelOrder(order._id)}
                >
                  Cancel Order
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
