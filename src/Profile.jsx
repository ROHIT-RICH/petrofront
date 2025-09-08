import React, { useState, useEffect } from "react";
import axiosInstance from "./api/axios";
import "./Profile.css";

const emptyAddress = {
  recipientName: "",
  recipientPhone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
};

const Profile = () => {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    addresses: [emptyAddress],
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Load user from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("userName");
    const email = localStorage.getItem("userEmail");
    const phone = localStorage.getItem("userPhone") || "";
    const addresses =
      JSON.parse(localStorage.getItem("userAddresses")) || [emptyAddress];

    if (token && name && email) {
      const normalized = (Array.isArray(addresses) ? addresses : [addresses]).map(
        (a) => ({
          recipientName: a.recipientName || "",
          recipientPhone: a.recipientPhone || "",
          line1: a.line1 || "",
          line2: a.line2 || "",
          city: a.city || "",
          state: a.state || "",
          postalCode: a.postalCode || "",
          country: a.country || "",
        })
      );

      setUser({ name, email, phone, addresses: normalized });
      setForm({
        name,
        email,
        phone,
        password: "",
        addresses: JSON.parse(JSON.stringify(normalized)),
      });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (index, field, value) => {
    const newAddresses = [...form.addresses];
    newAddresses[index][field] = value;
    setForm((prev) => ({ ...prev, addresses: newAddresses }));
  };

  const fetchAddressByPostalCode = async (postalCode, idx) => {
    if (!postalCode || postalCode.length !== 6) return;
    try {
      const res = await fetch(
        `https://api.postalpincode.in/pincode/${postalCode}`
      );
      const data = await res.json();
      if (data[0]?.PostOffice?.length > 0) {
        const office = data[0].PostOffice[0];
        handleAddressChange(idx, "city", office.District || "");
        handleAddressChange(idx, "state", office.State || "");
        handleAddressChange(idx, "country", "India");
      }
    } catch (err) {
      console.error("Postal API error:", err);
    }
  };

  const addAddress = () => {
    setForm((prev) => ({
      ...prev,
      addresses: [...prev.addresses, { ...emptyAddress }],
    }));
  };

  const removeAddress = (index) => {
    const newAddresses = form.addresses.filter((_, i) => i !== index);
    setForm((prev) => ({ ...prev, addresses: newAddresses }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      const res = await axiosInstance.put(
        "/auth/update-profile",
        {
          name: form.name,
          email: form.email,
          password: form.password,
          phone: form.phone,
          addresses: form.addresses,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const updatedUser = {
        name: res.data.name,
        email: res.data.email,
        phone: res.data.phone || form.phone,
        addresses:
          res.data.addresses && res.data.addresses.length
            ? res.data.addresses
            : form.addresses,
      };

      localStorage.setItem("userName", updatedUser.name);
      localStorage.setItem("userEmail", updatedUser.email);
      localStorage.setItem("userPhone", updatedUser.phone || "");
      localStorage.setItem(
        "userAddresses",
        JSON.stringify(updatedUser.addresses)
      );

      setUser(updatedUser);
      setForm({
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone || "",
        password: "",
        addresses: JSON.parse(JSON.stringify(updatedUser.addresses)),
      });

      setMessage("Profile updated successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Profile Info</h2>
        {user ? (
          <>
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone || "Not Available"}
            </p>

            <h3>Addresses</h3>
            {user.addresses.length > 0 ? (
              user.addresses.map((addr, idx) => (
                <div key={idx} className="address-block">
                  <p>
                    <strong>Recipient:</strong> {addr.recipientName || "Not Available"}{" "}
                    {addr.recipientPhone ? `(${addr.recipientPhone})` : ""} <br />
                    <strong>Line 1:</strong> {addr.line1 || "Not Available"} <br />
                    <strong>Line 2:</strong> {addr.line2 || "Not Available"} <br />
                    <strong>City:</strong> {addr.city || "Not Available"} <br />
                    <strong>State:</strong> {addr.state || "Not Available"} <br />
                    <strong>Postal Code:</strong> {addr.postalCode || "Not Available"} <br />
                    <strong>Country:</strong> {addr.country || "Not Available"}
                  </p>
                </div>
              ))
            ) : (
              <p>No Address Available</p>
            )}
          </>
        ) : (
          <p>Loading...</p>
        )}
      </div>

      <div className="profile-card">
        <h2>Edit Profile</h2>
        <form onSubmit={handleUpdate}>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Account Name"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Account Email"
          />
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="New Password (optional)"
          />

          <h3>Edit Addresses</h3>
          {form.addresses.map((addr, idx) => (
            <div key={idx} className="address-block">
              <input
                type="text"
                value={addr.recipientName}
                onChange={(e) =>
                  handleAddressChange(idx, "recipientName", e.target.value)
                }
                placeholder="Recipient Name"
              />
              <input
                type="tel"
                value={addr.recipientPhone}
                onChange={(e) =>
                  handleAddressChange(idx, "recipientPhone", e.target.value)
                }
                placeholder="Recipient Phone (10 digits)"
              />
              <input
                type="text"
                value={addr.line1}
                onChange={(e) =>
                  handleAddressChange(idx, "line1", e.target.value)
                }
                placeholder="Line 1"
              />
              <input
                type="text"
                value={addr.line2}
                onChange={(e) =>
                  handleAddressChange(idx, "line2", e.target.value)
                }
                placeholder="Line 2"
              />
              <input
                type="text"
                value={addr.city}
                onChange={(e) =>
                  handleAddressChange(idx, "city", e.target.value)
                }
                placeholder="City"
              />
              <input
                type="text"
                value={addr.state}
                onChange={(e) =>
                  handleAddressChange(idx, "state", e.target.value)
                }
                placeholder="State"
              />
              <input
                type="text"
                value={addr.postalCode}
                onChange={(e) => {
                  handleAddressChange(idx, "postalCode", e.target.value);
                  if (e.target.value.length === 6) {
                    fetchAddressByPostalCode(e.target.value, idx);
                  }
                }}
                placeholder="Postal Code"
              />
              <input
                type="text"
                value={addr.country}
                onChange={(e) =>
                  handleAddressChange(idx, "country", e.target.value)
                }
                placeholder="Country"
              />

              <button
                type="button"
                className="remove-address-btn"
                onClick={() => removeAddress(idx)}
              >
                Remove
              </button>
            </div>
          ))}

          <button
            type="button"
            className="add-address-btn"
            onClick={addAddress}
          >
            Add Address
          </button>

          <button type="submit">
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>

        {message && <p className="profile-message">{message}</p>}
      </div>
    </div>
  );
};

export default Profile;
