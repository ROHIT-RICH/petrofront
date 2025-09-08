import { useEffect, useState } from "react";
import axios from "../api/axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import "./Admin.css";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50"];

export default function Dashboard() {
  const [stats, setStats] = useState({
    revenue: 0,
    orders: 0,
    products: 0,
    monthlyRevenue: [],
    ordersStatus: {},
    topProducts: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
  const fetchStats = async () => {
    try {
      setLoading(true);
      // TEMP: dummy data
      // const dummyData = {
      //   revenue: 120000,
      //   orders: 50,
      //   products: 30,
      //   monthlyRevenue: [
      //     { month: "Apr", revenue: 20000 },
      //     { month: "May", revenue: 25000 },
      //     { month: "Jun", revenue: 15000 },
      //     { month: "Jul", revenue: 22000 },
      //     { month: "Aug", revenue: 18000 },
      //     { month: "Sep", revenue: 20000 },
      //   ],
      //   ordersStatus: { Pending: 5, Shipped: 20, Delivered: 25 },
      //   topProducts: [
      //     { title: "Product 1", totalSold: 50 },
      //     { title: "Product 2", totalSold: 40 },
      //     { title: "Product 3", totalSold: 35 },
      //     { title: "Product 4", totalSold: 30 },
      //     { title: "Product 5", totalSold: 25 },
      //   ],
      // };
      // setStats(dummyData);

      // Uncomment below for real API call later
      const res = await axios.get("/products/stats");
      console.log("res", res)
      setStats(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch stats");
    } finally {
      setLoading(false);
    }
  };
  fetchStats();
}, []);


  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p>{error}</p>;

  // Safe defaults to prevent runtime errors
  const ordersStatusData = Object.entries(stats.ordersStatus || {}).map(([status, count]) => ({
    name: status,
    value: count,
  }));

  const topProductsData = stats.topProducts || [];
  const monthlyRevenueData = stats.monthlyRevenue || [];

  return (
    <div>
      <h1>Dashboard</h1>

      {/* Cards */}
      <div className="cards">
        <div className="card">
          <h3>Total Revenue</h3>
          <p>₹{stats.revenue}</p>
        </div>
        <div className="card">
          <h3>Total Orders</h3>
          <p>{stats.orders}</p>
        </div>
        <div className="card">
          <h3>Products in Store</h3>
          <p>{stats.products}</p>
        </div>
      </div>

      {/* Monthly Revenue Chart */}
      <h2>Monthly Revenue (Last 6 Months)</h2>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={monthlyRevenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Orders Status Pie Chart */}
      <h2>Orders Status</h2>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={ordersStatusData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {ordersStatusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Top Products Bar Chart */}
      <h2>Top 5 Products</h2>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart
            data={topProductsData}
            layout="vertical"
            margin={{ top: 20, right: 30, left: 80, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="title" type="category" />
            <Tooltip />
            <Bar dataKey="totalSold" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
