
import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductsList() {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
      gap: "2rem"
    }}>
      {products.map((product) => (
        <div key={product.id} style={{
          padding: "1.5rem",
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
          textAlign: "center",
          transition: "transform 0.2s",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem", color: "#111827" }}>
            {product.name}
          </h2>
          <p style={{ fontSize: "1rem", color: "#6b7280", marginBottom: "1rem" }}>
            ${product.price}
          </p>
          <Link to={`/products/${product.id}`} style={{
            display: "inline-block",
            padding: "0.5rem 1rem",
            backgroundColor: "#f59e0b",
            color: "#fff",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
          }}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}
