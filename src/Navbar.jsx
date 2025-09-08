import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchCart } from "./Slices/cartSlice";
import "./Navbar.css";

const Navbar = ({ onCategorySelect, searchTerm, setSearchTerm }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const categories = ["Fuel Dispensers", "Canopies", "Sign Boards"];

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName");
  const isLoggedIn = !!token;

  // ✅ Re-fetch cart on refresh/mount so count appears
  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchCart());
    }
  }, [dispatch, isLoggedIn]);

  const totalQuantity = Array.isArray(cartItems)
    ? cartItems.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
    : 0;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    navigate("/login");
    window.location.reload();
  };

  // ✅ Close user menu if clicked outside
  const userMenuRef = useRef();
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link className="logo" to={"/"}>
          <div className="logoheading">PetroShop</div>
        </Link>

        <div
          className="browse-categories"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          Browse Categories
          <div className={`dropdown ${showDropdown ? "show" : ""}`}>
            <ul>
              {categories.map((cat, index) => (
                <li key={index} onClick={() => onCategorySelect(cat)}>
                  {cat}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="navbar-center">
        <input
          type="text"
          placeholder="Search products..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="navbar-right">
        <Link to="/cart">
          <button className="nav-btn">
            Cart {totalQuantity > 0 && `(${totalQuantity})`}
          </button>
        </Link>

        {isLoggedIn ? (
          <div className="user-dropdown" ref={userMenuRef}>
            <button
              className="nav-btn login-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              {userName || "User"}
              <span className={`arrow ${showUserMenu ? "open" : ""}`}></span>
            </button>
            {showUserMenu && (
              <div className="dropdown show">
                <ul>
                  <Link to="/profile" onClick={() => setShowUserMenu(false)}>
                    <li>Profile</li>
                  </Link>

                  <Link to="/order" onClick={() => setShowUserMenu(false)}>
                    <li>My Orders</li>
                  </Link>

                  <Link to="/cart" onClick={() => setShowUserMenu(false)}>
                    <li>Cart {totalQuantity > 0 && `(${totalQuantity})`}</li>
                  </Link>

                  <Link to="/favorites" onClick={() => setShowUserMenu(false)}>
                    <li> Favorites</li>
                  </Link>

                  <li
                    onClick={() => {
                      handleLogout();
                      setShowUserMenu(false);
                    }}
                  >
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login">
            <button className="nav-btn login-btn">Login</button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
