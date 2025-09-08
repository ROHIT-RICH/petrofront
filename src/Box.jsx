import React, { useMemo } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { toggleFavorite } from "./Slices/favoritesSlice";
import "./Box.css";

function Box({ product, onClick }) {
  const dispatch = useDispatch();
  const favIds = useSelector((s) => s.favorites.ids, shallowEqual);

  const inStock = Number(product.stock) > 0;
  const isFav = favIds.includes(String(product._id));

  // 🔹 Ensure image URL works for Cloudinary objects or direct URLs
  const imgSrc = useMemo(() => {
    if (Array.isArray(product.images) && product.images.length > 0) {
      return product.images[0]?.url || product.images[0];
    }
    if (typeof product.images === "string") return product.images;
    return ""; // fallback
  }, [product.images]);

  const handleToggleFav = (e) => {
    e.stopPropagation();
    dispatch(toggleFavorite(product._id));
  };

  const shortDesc = useMemo(() => {
    if (!product.description) return "";
    return product.description.length > 100
      ? product.description.substring(0, 100) + "..."
      : product.description;
  }, [product.description]);

  // ✅ Availability logic
  let availabilityLabel = "In Stock";
  let availabilityClass = "in";

  if (product.stock === 0) {
    availabilityLabel = "Out of Stock";
    availabilityClass = "out";
  } else if (
    product.lowStockThreshold &&
    product.stock < product.lowStockThreshold
  ) {
    availabilityLabel = `Low Stock (${product.stock} left)`;
    availabilityClass = "low";
  }

  return (
    <div
      className={`box ${inStock ? "" : "box-disabled"}`}
      aria-disabled={!inStock}
      onClick={inStock ? onClick : undefined}
    >
      <div className="box-image-wrapper">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={product.title}
            role={inStock ? "button" : "img"}
            className="box-image"
          />
        ) : (
          <div className="image-placeholder">No Image</div>
        )}
        <button
          className={`fav-btn ${isFav ? "on" : ""}`}
          aria-pressed={isFav}
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          onClick={handleToggleFav}
        >
          {isFav ? "♥" : "♡"}
        </button>
      </div>

      <h3 className={!inStock ? "muted" : ""}>{product.title}</h3>
      <p className={!inStock ? "muted" : ""}>Brand: {product.brand}</p>
      <p className={`desc ${!inStock ? "muted" : ""}`}>{shortDesc}</p>

      <p className={`availability ${availabilityClass}`}>
        {availabilityLabel}
        <br />
        <span className="price mb-4">₹{product.price}/-</span>
      </p>

      {!inStock && <div className="soldout-badge">Unavailable</div>}
    </div>
  );
}

export default Box;
