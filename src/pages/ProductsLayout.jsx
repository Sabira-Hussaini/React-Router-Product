
import { Outlet } from "react-router-dom";

export default function ProductsLayout() {
  return (
    <div style={{ padding: "2rem", fontFamily: "'Segoe UI', sans-serif" }}>
      <h1 style={{ fontSize: "2.5rem", color: "#111827", marginBottom: "0.5rem" }}>
        Products
      </h1>
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>
        Browse our available products. Click on any product to view details.
      </p>
      <Outlet />
    </div>
  );
}
