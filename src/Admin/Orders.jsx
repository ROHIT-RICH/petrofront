import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Admin.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"];

  // Load all orders with payments
  const loadOrders = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/orders");
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error loading orders:", err);
      setError("Failed to load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Update order status
  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      setOrders(prev => prev.map(o => (o._id === id ? { ...o, status } : o)));
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Failed to update status.");
    }
  };

  // Mark COD as paid
  const markCodPaid = async (orderId) => {
    try {
      const { data } = await api.patch(`/payments/${orderId}/cod`);
      const updatedPayment = data.payment;

      setOrders(prev =>
        prev.map(o =>
          o._id === updatedPayment.order.toString()
            ? {
                ...o,
                payments: o.payments.map(p =>
                  p._id === updatedPayment._id ? updatedPayment : p
                ),
                status: updatedPayment.status === "success" ? "processing" : o.status,
              }
            : o
        )
      );
    } catch (err) {
      console.error("Error marking COD as paid:", err);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p className="error">{error}</p>;

  // Separate COD and Online orders
  const codOrders = orders.filter(o => o.payments?.some(p => p.mode === "cod"));
  const onlineOrders = orders.filter(o => o.payments?.some(p => p.mode === "online"));

  const renderTable = (data, title, filterMode) => (
    <>
      <h2>{title}</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Buyer</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Placed</th>
            <th>Txn ID</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>No orders found</td>
            </tr>
          ) : (
            data.map(o => {
              const payment = o.payments.find(p => p.mode === filterMode);
              return (
                <tr key={o._id}>
                  <td>{o._id.slice(-6)}</td>
                  <td>{o.customer?.name || o.user?.name || o.address?.recipientName || "Unknown"}</td>
                  <td>₹{o.total?.toFixed(2)}</td>
                  <td>{payment?.mode?.toUpperCase() || "N/A"}</td>
                  <td>
                    <select
                      value={o.status} // Always reflect order status from DB
                      onChange={(e) => updateStatus(o._id, e.target.value)}
                      disabled={
                        (payment?.mode === "cod" && payment?.status === "success") ||
                        (payment?.mode === "online" && payment?.status !== "success")
                      }
                    >
                      {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString()}</td>
                  <td>{payment?.mode === "online" ? payment.transactionId : ""}</td>
                  <td>
                    <button onClick={() => setSelectedOrder(o)}>View</button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </>
  );

  return (
    <div className="orders-container">
      <h1>Orders</h1>

      {/* COD Orders Table */}
      {renderTable(codOrders, "COD Orders", "cod")}

      {/* Online Orders Table */}
      {renderTable(onlineOrders, "Online Orders", "online")}

      {/* Modal */}
      {selectedOrder && (
        <div className="modal">
          <div className="modal-content">
            <h3>Order Details</h3>
            <p><strong>Customer:</strong> {selectedOrder.customer?.name || selectedOrder.user?.name}</p>
            <p><strong>Email:</strong> {selectedOrder.customer?.email || selectedOrder.user?.email}</p>
            <p><strong>Phone:</strong> {selectedOrder.customer?.phone || selectedOrder.user?.phone || selectedOrder.address?.recipientPhone}</p>

            <h4>Items:</h4>
            <ul>
              {selectedOrder.items?.map((it, idx) => (
                <li key={idx}>{it.title} × {it.quantity} = ₹{it.price * it.quantity}</li>
              ))}
            </ul>

            <p>
              <strong>Address:</strong> {selectedOrder.address?.line1}, {selectedOrder.address?.city}, {selectedOrder.address?.state} - {selectedOrder.address?.postalCode}
            </p>

            {selectedOrder.payments?.map(p => (
              <div key={p._id}>
                <h4>Payment Details ({p.mode.toUpperCase()})</h4>
                <p><strong>Status:</strong> {p.status}</p>
                <p><strong>Amount:</strong> ₹{p.amount}</p>
                {p.mode === "online" && <p><strong>Transaction ID:</strong> {p.transactionId}</p>}
                {p.mode === "cod" && p.status !== "success" && (
                  <button className="cod-btn" onClick={() => markCodPaid(selectedOrder._id)}>Mark as Paid</button>
                )}
              </div>
            ))}

            <button onClick={() => setSelectedOrder(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
