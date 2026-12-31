import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const UserSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <div
      style={{
        width: "250px",
        background: "#ffd6e8",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
        height: "100vh",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ color: "#4B0082" }}>
        💎 Jewellery Booking
      </h2>

      <div
  onClick={() => navigate("/home")}
  style={{
    padding: "12px",
    marginTop: "20px",
    cursor: "pointer",
    background:
      location.pathname === "/home"
        ? "#4B0082"
        : "transparent",
    color:
      location.pathname === "/home"
        ? "#fff"
        : "#000",
    borderRadius: "10px",
  }}
>
  🏠 Home
</div>

      <div
  onClick={() => navigate("/products")}
  style={{
    padding: "12px",
    marginTop: "10px",
    cursor: "pointer",
    background:
      location.pathname === "/products"
        ? "#4B0082"
        : "transparent",
    color:
      location.pathname === "/products"
        ? "#fff"
        : "#000",
    borderRadius: "10px",
  }}
>
  💍 Products
</div>

      <div
  onClick={() => navigate("/my-bookings")}
  style={{
    padding: "12px",
    marginTop: "10px",
    cursor: "pointer",
    background:
      location.pathname === "/my-bookings"
        ? "#4B0082"
        : "transparent",
    color:
      location.pathname === "/my-bookings"
        ? "#fff"
        : "#000",
    borderRadius: "10px",
  }}
>
  📖 My Bookings
</div>

      <div
        onClick={() => navigate("/")}
        style={{
          padding: "12px",
          marginTop: "10px",
          color: "red",
          cursor: "pointer",
        }}
      >
        🚪 Logout
      </div>
    </div>
  );
};

export default UserSidebar;