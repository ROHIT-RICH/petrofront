import React, { useState, useEffect } from "react";
import Box from "./Box";
import Modal from "./Modal";
import axios from "./api/axios";
import "./App.css";

function Content({ filters, searchTerm }) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Fetch products from backend and normalize
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("/products"); // GET /api/products
        const normalized = Array.isArray(response.data)
          ? response.data.map((p) => ({
              _id: p._id ?? p.id ?? p.productId ?? null,
              title: p.title,
              description: p.description ?? p.descriptaion ?? "",
              price: Number(p.price) || 0,
              images: Array.isArray(p.images)
                ? p.images
                : p.images
                ? [p.images]
                : [],
              stock: Number(p.stock) || 0,
              category: p.category ?? "",
              brand: p.brand ?? "",
              lowStockThreshold: Number(p.lowStockThreshold) || 0, // ✅ include this
              availability:
                (Number(p.stock) || 0) > 0 ? "In Stock" : "Out of Stock",
            }))
          : [];
        setProducts(normalized);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((b) => {
    const priceMatch =
      !filters.priceRange ||
      (filters.priceRange === "$0 - $500" && b.price <= 500) ||
      (filters.priceRange === "$500 - $1000" &&
        b.price > 500 &&
        b.price <= 1000) ||
      (filters.priceRange === "$1000+" && b.price > 1000);

    const term = (searchTerm || "").toLowerCase();
    const searchMatch =
      !term ||
      b.title?.toLowerCase().includes(term) ||
      b.description?.toLowerCase().includes(term);

    const availabilityMatch =
      !filters.availability || b.availability === filters.availability;

    return (
      (!filters.category || b.category === filters.category) &&
      (!filters.brand || b.brand === filters.brand) &&
      availabilityMatch &&
      priceMatch &&
      searchMatch
    );
  });

  return (
    <div className="content-wrapper">
      <div className="content-header-main">
        <h2>One Stop Solution For your Petrol Pump</h2>
      </div>

      <div className="content-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Box
              key={product._id || product.title}
              product={product}
              onClick={() => setSelectedProduct(product)}
            />
          ))
        ) : (
          <p>No products match your search or filters.</p>
        )}
      </div>

      {selectedProduct && (
        <Modal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

export default Content;
