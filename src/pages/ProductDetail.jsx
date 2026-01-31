// src/pages/ProductDetail.jsx
import { useNavigate, useParams } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <h2 style={{ color: "#dc2626" }}>Product not found</h2>
        <button 
          onClick={() => navigate("/products")}
          style={{
            marginTop: "1rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#f59e0b",
            border: "none",
            color: "#fff",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "2rem", fontFamily: "'Segoe UI', sans-serif" }}>
      <h2 style={{ fontSize: "2rem", color: "#111827", marginBottom: "1rem" }}>{product.name}</h2>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Description:</strong> {product.description}</p>
      <button 
        onClick={() => navigate("/products")}
        style={{
          marginTop: "1.5rem",
          padding: "0.5rem 1rem",
          backgroundColor: "#f59e0b",
          border: "none",
          color: "#fff",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Back to Products
      </button>
    </div>
  );
}
