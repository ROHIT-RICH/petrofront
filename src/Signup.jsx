import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "./api/axios"; // use your axios instance
import "./Signup.css";

const Signup = () => {
  const [name, setName] = useState(""); // added
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axiosInstance.post("/auth/register", {
        name,
        email,
        phone,
        password,
      });

      if (res.data) {
        alert("Registration successful! Please log in.");
        navigate("/login");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong. Try again!"
      );
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Create Account</h2>
        <p>Register to start shopping</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            inputMode="numeric"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => {
              // Allow only digits 0–9 and max 10
              const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
              setPhone(value);
            }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Register</button>
        </form>
        {error && <p className="error">{error}</p>}
        <div className="signup-footer">
          <p>
            Already have an account? <Link to="/login">Back to Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
