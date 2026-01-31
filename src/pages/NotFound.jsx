
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{
      textAlign: "center",
      padding: "3rem",
      fontFamily: "'Segoe UI', sans-serif",
      color: "#111827"
    }}>
      <h1 style={{ fontSize: "4rem", marginBottom: "1rem" }}>404</h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>Page not found</p>
      <Link to="/" style={{
        padding: "0.5rem 1rem",
        backgroundColor: "#f59e0b",
        color: "#fff",
        borderRadius: "8px",
        textDecoration: "none",
        fontWeight: "bold"
      }}>
        Go Home
      </Link>
    </div>
  );
}
