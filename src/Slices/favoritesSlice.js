import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });
API.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("token");
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

// ✅ Fetch favorites from backend
export const fetchFavorites = createAsyncThunk("fav/fetch", async () => {
  const { data } = await API.get("/favorites/");
  const ids = Array.isArray(data?.ids) ? data.ids : [];
  localStorage.setItem("favorites", JSON.stringify(ids)); // save locally
  return ids;
});

// ✅ Toggle favorite on backend + update local
export const toggleFavorite = createAsyncThunk(
  "fav/toggle",
  async (productId) => {
    const { data } = await API.post(`/favorites/${productId}/toggle`);
    const ids = Array.isArray(data?.ids) ? data.ids : [];
    localStorage.setItem("favorites", JSON.stringify(ids)); // save locally
    return ids;
  }
);

// ✅ Initialize state from localStorage first
const initialState = {
  ids: JSON.parse(localStorage.getItem("favorites")) || [],
  status: "idle",
  error: null,
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavorites.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.ids = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.ids = action.payload;
      });
  },
});

export default favoritesSlice.reducer;
