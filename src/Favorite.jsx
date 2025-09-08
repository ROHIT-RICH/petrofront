import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Box from "./Box"; // your Box component
import { selectFavProducts } from "./Selector/favoritesSelectors";
import { fetchFavorites } from "./Slices/favoritesSlice";
import { fetchProducts } from "./Slices/productsSlice";

function Favorites() {
  const dispatch = useDispatch();

  // Fetch favorite product IDs and all products
  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchFavorites());
  }, [dispatch]);

  const favProducts = useSelector(selectFavProducts);

  const favStatus = useSelector((state) => state.favorites.status);
  if (favStatus === "loading") return <p>Loading favorites...</p>;

  if (!favProducts || favProducts.length === 0) {
    return <p style={{ padding: "1rem" }}>No favorites yet.</p>;
  }

  return (
    <div>
      <h1>My Favorites</h1>
      <div className="product-grid">
        {favProducts.map((product) => (
          <Box key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
