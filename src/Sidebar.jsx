import React, { useState, useEffect } from "react";
import { FiFilter } from "react-icons/fi";
import "./sidebar.css";

function Filter({ filters, onChange, onApply }) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const categoryRes = await fetch(
          "http://localhost:5000/api/products/categories/list"
        );
        const brandRes = await fetch(
          "http://localhost:5000/api/products/brands/list"
        );

        setCategories(await categoryRes.json());
        setBrands(await brandRes.json());
      } catch (err) {
        console.error("Error fetching filters:", err);
      }
    };
    fetchFilters();
  }, []);

  return (
    <>
      {/* Toggle button for mobile */}
      <button className="toggle-filter-btn" onClick={() => setFilterOpen(true)}>
        <FiFilter size={22} />
      </button>

      {/* Overlay */}
      {filterOpen && (
        <div
          className="filter-overlay active"
          onClick={() => setFilterOpen(false)}
        />
      )}

      {/* Sidebar filter */}
      <div className={`filterr ${filterOpen ? "open" : ""}`}>
        <button
          className="close-filter-btn"
          onClick={() => setFilterOpen(false)}
        >
          ×
        </button>

        <h2>Filter</h2>

        {/* Categories */}
        <div className="filter-section">
          <h3>Categories</h3>
          <select
            value={filters.category}
            onChange={(e) => onChange({ ...filters, category: e.target.value })}
          >
            <option value="">All</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Brands */}
        <div className="filter-section">
          <h3>Brands</h3>
          <select
            value={filters.brand}
            onChange={(e) => onChange({ ...filters, brand: e.target.value })}
          >
            <option value="">All</option>
            {brands.map((brand, idx) => (
              <option key={idx} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div className="filter-section">
          <h3>Price Range</h3>
          <select
            value={filters.priceRange}
            onChange={(e) =>
              onChange({ ...filters, priceRange: e.target.value })
            }
          >
            <option value="">All</option>
            <option value="0-500">₹0 - ₹500</option>
            <option value="500-1000">₹500 - ₹1000</option>
            <option value="1000+">₹1000+</option>
          </select>
        </div>

        {/* Availability */}
        <div className="filter-section">
          <h3>Availability</h3>
          <select
            value={filters.availability}
            onChange={(e) =>
              onChange({ ...filters, availability: e.target.value })
            }
          >
            <option value="">All</option>
            <option value="In Stock">In Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>

        <button className="apply-btn" onClick={onApply}>
          Apply Filters
        </button>
      </div>
    </>
  );
}

export default Filter;
