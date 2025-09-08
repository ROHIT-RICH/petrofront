import { useEffect, useState } from "react";
import api from "../api/axios"; 
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar
} from "recharts";
import "./Admin.css";

export default function Analytics() {
  const [salesData, setSalesData] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const salesRes = await api.get("/admin/sales-trend");
        const productRes = await api.get("/admin/top-products");
        setSalesData(salesRes.data);
        setTopProducts(productRes.data);
      } catch (err) {
        console.error("Analytics fetch failed:", err);
      }
    };
    fetchAnalytics();
  }, []);

  return (
    <div>
      <h1>Analytics</h1>

      <div className="chart-container">
        <h3>Sales Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#8884d8" />
            <Line type="monotone" dataKey="orders" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h3>Top Products</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topProducts}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="title" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
