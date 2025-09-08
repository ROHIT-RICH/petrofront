import axios from "axios";

const API_BASE_URL =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_URL) ||
  "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// Attach Authorization if a token is present
api.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        delete config.headers.Authorization;
      }
    } catch {
      // ignore storage errors
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Centralized response handling
api.interceptors.response.use(
  (response) => {
    
    // 🔹 Auto-store user info (if present in response)
    if (response?.data?.user) {
      const user = response.data.user;
      try {
        localStorage.setItem("userName", user.name || "");
        localStorage.setItem("userEmail", user.email || "");
        localStorage.setItem("userRole", user.role || "");
        if (user.address) {
          localStorage.setItem("userAddresses", JSON.stringify(user.address)); 
        }

      } catch {
        console.warn("[API] Failed to persist user info in localStorage");
      }
    }
    return response;
  },
  (error) => {
    const status = error?.response?.status;
    const msg =
      error?.response?.data?.message || error.message || "Request failed";

    if (status === 401) {
      try {
        localStorage.removeItem("token");
        localStorage.removeItem("userName");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userRole");
        localStorage.removeItem("userAddresses");
      } catch {}
      console.warn("[API] 401 Unauthorized:", msg);
    } else if (status === 403) {
      console.warn("[API] 403 Forbidden:", msg);
    } else if (status === 404) {
      console.warn("[API] 404 Not Found:", msg);
    } else if (error.request && !error.response) {
      console.warn("[API] No response from server:", error.request);
    } else {
      console.warn("[API] Error:", msg);
    }
    return Promise.reject(error);
  }
);

export default api;
