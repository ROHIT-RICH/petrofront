import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Admin.css";

// Modal Component
const PaymentModal = ({ payment, onClose }) => {
  if (!payment) return null;

  // 🔹 Determine customer details safely
  const customerName =
    payment.order?.customer?.name ||
    payment.order?.user?.name ||
    payment.order?.address?.recipientName ||
    "Unknown";

  const customerEmail =
    payment.order?.customer?.email ||
    payment.order?.user?.email ||
    "N/A";

  const customerPhone =
    payment.order?.customer?.phone ||
    payment.order?.user?.phone ||
    payment.order?.address?.recipientPhone ||
    "N/A";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Payment Details</h3>
        <p><strong>Order ID:</strong> {payment.order?._id || payment.orderId || "N/A"}</p>
        <p><strong>Customer:</strong> {customerName} ({customerEmail})</p>
        <p><strong>Phone:</strong> {customerPhone}</p>
        <p><strong>Mode:</strong> {payment.mode?.toUpperCase()}</p>
        <p><strong>Status:</strong> {payment.status}</p>
        <p><strong>Amount:</strong> ₹{payment.amount}</p>
        <p><strong>Date:</strong> {new Date(payment.createdAt).toLocaleString()}</p>

        {payment.mode === "online" && (
          <>
            <h4>Transaction Details</h4>
            <p><strong>Txn ID:</strong> {payment.transactionId}</p>
            <p><strong>Razorpay Order ID:</strong> {payment.razorpayOrderId}</p>
            <p><strong>Payment ID:</strong> {payment.razorpayPaymentId}</p>
            <p><strong>Signature:</strong> {payment.razorpaySignature}</p>
          </>
        )}

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const loadPayments = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/payments");
      setPayments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error loading payments:", err);
      setError("Failed to load payments. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  const codPayments = payments.filter((p) => p.mode === "cod");
  const onlinePayments = payments.filter((p) => p.mode === "online");

  const renderTable = (data, title, showTransaction) => (
    <>
      <h2>{title}</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Mode</th>
            <th>Status</th>
            <th>Amount</th>
            <th>Date</th>
            {showTransaction && <th>Txn ID</th>}
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={showTransaction ? 8 : 7} style={{ textAlign: "center" }}>
                No payments found
              </td>
            </tr>
          ) : (
            data.map((p) => {
              const customerName =
                p.order?.customer?.name ||
                p.order?.user?.name ||
                p.order?.address?.recipientName ||
                "Unknown";

              return (
                <tr key={p._id}>
                  <td>{p.order?._id?.slice(-6) || "N/A"}</td>
                  <td>{customerName}</td>
                  <td>{p.mode?.toUpperCase()}</td>
                  <td className={`status ${p.status}`}>{p.status}</td>
                  <td>₹{p.amount}</td>
                  <td>{new Date(p.createdAt).toLocaleString()}</td>
                  {showTransaction && <td>{p.transactionId || "N/A"}</td>}
                  <td>
                    <button onClick={() => setSelectedPayment(p)}>View</button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </>
  );

  if (loading) return <p>Loading payments...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="payments-container">
      <h1>Payments</h1>
      {renderTable(codPayments, "COD Payments", false)}
      {renderTable(onlinePayments, "Online Payments", true)}

      <PaymentModal payment={selectedPayment} onClose={() => setSelectedPayment(null)} />
    </div>
  );
}
