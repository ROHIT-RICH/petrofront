import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Content from "./Content";
import EnhancedFooter from "./EnhancedFooter";
import Login from "./Login";
import Signup from "./Signup";
import AboutUs from "./AboutUs";
import Policy from "./Policy"; 
import Terms from "./Terms"; 
import Contact from "./Contact";
import Cart from "./Cart";
import Payment from "./Payment";
import Profile from "./Profile";
import FavoritesPage from "./Favorite";

// 🔹 Admin imports
import AdminLayout from "./Admin/AdminLayout";
import Dashboard from "./Admin/Dashboard";
import Products from "./Admin/Products";
import Orders from "./Admin/Orders";
import Analytics from "./Admin/Analytics";
import BuyerOrders from "./BuyerOrder";
import PaymentInfo from "./Admin/PaymentInfo"

function App() {
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    priceRange: "",
    availability: "",
  });

  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [searchTerm, setSearchTerm] = useState("");

  const handleFilterChange = (newFilters) => setFilters(newFilters);
  const handleApply = () => setAppliedFilters(filters);

  const handleCategorySelect = (category) => {
    const newFilters = { ...filters, category };
    setFilters(newFilters);
    setAppliedFilters(newFilters);
  };

  // ✅ detect current path
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {/* Show Navbar & Footer only if NOT in admin */}
      {!isAdminRoute && (
        <Navbar 
          onCategorySelect={handleCategorySelect} 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
        />
      )}

      <Routes>
        {/* Buyer routes */}
        <Route
          path="/"
          element={
            <div className="container">
              <Sidebar
                filters={filters}
                onChange={handleFilterChange}
                onApply={handleApply}
              />
              <Content filters={appliedFilters} searchTerm={searchTerm} />
            </div>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/terms" element={<Terms />} /> 
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/order" element={<BuyerOrders />} />

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="PaymentInfo" element={<PaymentInfo />} />
        </Route>
      </Routes>

      {!isAdminRoute && <EnhancedFooter />}
    </>
  );
}

export default App;
