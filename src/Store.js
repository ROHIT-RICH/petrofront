import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./Slices/cartSlice";
import favoritesReducer from "./Slices/favoritesSlice"; // import the slice
import productsReducer from "./Slices/productsSlice";


export const store = configureStore({
  reducer: {
    cart: cartReducer,
    favorites: favoritesReducer,
    products: productsReducer, 
  },
});

