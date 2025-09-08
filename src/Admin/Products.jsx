import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Admin.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    images: [], // existing uploaded images
    price: "",
    category: "",
    brand: "",
    stock: "",
    active: true,
  });
  const [imageFiles, setImageFiles] = useState([]); // new files to upload
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const loadProducts = async () => {
    try {
      const { data } = await api.get("/products/admin/all");
      setProducts(data);
    } catch (err) {
      console.error("Error loading products:", err);
    }
  };

  const handleFileChange = (e) => {
    setImageFiles([...e.target.files]);
  };

  const createOrUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("category", form.category);
      formData.append("brand", form.brand);
      formData.append("stock", form.stock);
      formData.append("active", form.active);

      // Append new image files
      imageFiles.forEach((file) => formData.append("images", file));

      let data;
      if (isEditing) {
        const res = await api.put(`/products/${editId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        data = res.data;
        setProducts((prev) =>
          prev.map((prod) => (prod._id === editId ? data : prod))
        );
      } else {
        const res = await api.post("/products", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        data = res.data;
        setProducts((prev) => [...prev, data]);
      }

      resetForm();
      setShowModal(false);
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };

  const removeExistingImage = async (idx) => {
    const imageToRemove = form.images[idx];
    try {
      await api.post("/products/remove-image", {
        productId: editId,
        public_id: imageToRemove.public_id,
      });
      setForm({
        ...form,
        images: form.images.filter((_, i) => i !== idx),
      });
    } catch (err) {
      console.error("Error removing image:", err);
    }
  };

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      images: [],
      price: "",
      category: "",
      brand: "",
      stock: "",
      active: true,
    });
    setImageFiles([]);
    setIsEditing(false);
    setEditId(null);
  };

  const startEdit = (product) => {
    setForm({ ...product });
    setEditId(product._id);
    setIsEditing(true);
    setShowModal(true);
    setImageFiles([]);
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const filteredProducts = products.filter((p) =>
    [p.title, p.description].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    loadProducts();
    const handleEsc = (e) => e.key === "Escape" && setShowModal(false);
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="products-page">
      <div className="header-bar">
        <h1>Products</h1>
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button onClick={() => setShowModal(true)} className="edit">
          + Add Product
        </button>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{isEditing ? "Edit Product" : "Add Product"}</h2>
            <form onSubmit={createOrUpdateProduct} className="form">
              <input
                placeholder="Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
              <textarea
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
              <input type="file" name="images" multiple onChange={handleFileChange} />

              <div className="image-previews">
                {/* Existing images */}
                {form.images.map((img, idx) => (
                  <div key={idx} className="image-preview">
                    <img src={img.url} alt={`uploaded-${idx}`} />
                    <button type="button" onClick={() => removeExistingImage(idx)}>×</button>
                  </div>
                ))}

                {/* New selected files */}
                {imageFiles.length > 0 &&
                  Array.from(imageFiles).map((file, idx) => (
                    <div key={idx} className="image-preview">
                      <img src={URL.createObjectURL(file)} alt={`file-${idx}`} />
                    </div>
                  ))}
              </div>

              <input
                type="number"
                placeholder="Price"
                value={form.price ?? ""}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                min="0"
              />
              <input
                placeholder="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
              <input
                placeholder="Brand"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
              />
              <input
                type="number"
                placeholder="Stock"
                value={form.stock ?? ""}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                min="0"
              />
              <select
                value={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.value === "true" })}
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>

              <div className="modal-actions">
                <button type="submit">{isEditing ? "Update" : "Add"} Product</button>
                <button
                  type="button"
                  className="danger"
                  onClick={() => {
                    resetForm();
                    setShowModal(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="product-grid">
        {filteredProducts.map((p) => (
          <div key={p._id} className="product-card">
            <div className="product-image">
              {p.images?.length > 0 ? (
                <img src={p.images[0].url} alt={p.title} />
              ) : (
                <div className="placeholder">No Image</div>
              )}
            </div>
            <div className="product-info">
              <h3>{p.title}</h3>
              <p className="price">₹{p.price}</p>
              <p className="category">{p.category}</p>
              <p className="brand">{p.brand}</p>
              <p className="stock">{p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}</p>
              <button
                className={`status-toggle ${p.active ? "active" : "inactive"}`}
                onClick={async () => {
                  try {
                    await api.put(`/products/${p._id}`, { ...p, active: !p.active });
                    setProducts((prev) =>
                      prev.map((prod) =>
                        prod._id === p._id ? { ...prod, active: !prod.active } : prod
                      )
                    );
                  } catch (err) {
                    console.error("Error updating status:", err);
                  }
                }}
              >
                {p.active ? "Active" : "Inactive"}
              </button>
            </div>
            <div className="card-actions">
              <button onClick={() => startEdit(p)} className="edit">Edit</button>
              <button onClick={() => deleteProduct(p._id)} className="danger">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
