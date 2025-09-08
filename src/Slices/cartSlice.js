import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Attach token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Optional: 401 handling
API.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
    }
    return Promise.reject(error);
  }
);

// Helpers
const extractItems = (data) => {
  // Defensive: only accept arrays from known shapes
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.items)) return data.items;
  if (data && data.cart && Array.isArray(data.cart.items)) return data.cart.items;
  return [];
};

// Thunks
export const fetchCart = createAsyncThunk("cart/fetchCart", async (_, { rejectWithValue }) => {
  try {
    const res = await API.get("/cart");
    return extractItems(res.data);
  } catch (e) {
    return rejectWithValue(e.response?.data || e.message);
  }
});

export const addItemToCart = createAsyncThunk(
  "cart/addItem",
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const res = await API.post("/cart/add", { productId, quantity });
      return extractItems(res.data); // may be [] if API returns only a message
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message);
    }
  }
);

export const updateCartItem = createAsyncThunk(
  "cart/updateItem",
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const res = await API.put(`/cart/${productId}`, { quantity });
      return extractItems(res.data);
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message);
    }
  }
);

export const removeItemFromCart = createAsyncThunk(
  "cart/removeItem",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await API.delete(`/cart/${productId}`);
      return extractItems(res.data);
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message);
    }
  }
);

export const clearCartItems = createAsyncThunk(
  "cart/clearCart",
  async (_, { rejectWithValue }) => {
    try {
      await API.delete("/cart/clear");
      const res = await API.get("/cart");          // sync with server
      return extractItems(res.data);               // -> []
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message);
    }
  }
);


// Slice
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
        state.status = "succeeded";
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // Add
      .addCase(addItemToCart.fulfilled, (state, action) => {
        const payload = Array.isArray(action.payload) ? action.payload : [];
        if (payload.length) state.items = payload; // trust payload only if array not empty
        // else keep current items; component can call fetchCart() if needed
      })
      .addCase(addItemToCart.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      })

      // Update
      .addCase(updateCartItem.fulfilled, (state, action) => {
        const payload = Array.isArray(action.payload) ? action.payload : [];
        if (payload.length) state.items = payload;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      })

      // Remove
      .addCase(removeItemFromCart.fulfilled, (state, action) => {
        const payload = Array.isArray(action.payload) ? action.payload : [];
        if (payload.length || state.items.length === 1) state.items = payload;
        // If backend returns [], reflect empty cart
      })
      .addCase(removeItemFromCart.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      })

      // Clear
      .addCase(clearCartItems.fulfilled, (state, action) => {
        // If the thunk returns items from a follow-up GET, use them; otherwise clear.
        state.items = Array.isArray(action.payload) ? action.payload : [];
        state.error = null;
      })
      .addCase(clearCartItems.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      })
  },
});

export default cartSlice.reducer;
