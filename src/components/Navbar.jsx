
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "center",
      padding: "1rem 2rem",
      backgroundColor: "#1f2937",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      marginBottom: "2rem"
    }}>
      <NavLink
        to="/"
        style={({ isActive }) => ({
          marginRight: "2rem",
          fontWeight: isActive ? "bold" : "normal",
          color: isActive ? "#facc15" : "#f3f4f6",
          textDecoration: "none",
          fontSize: "1.2rem",
        })}
      >
        Home
      </NavLink>
      <NavLink
        to="/products"
        style={({ isActive }) => ({
          fontWeight: isActive ? "bold" : "normal",
          color: isActive ? "#facc15" : "#f3f4f6",
          textDecoration: "none",
          fontSize: "1.2rem",
        })}
      >
        Products
      </NavLink>
    </nav>
  );
}
