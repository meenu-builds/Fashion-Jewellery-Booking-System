import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const AdminSidebar = () => {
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
        💎 Admin Panel
      </h2>

      <div
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "12px",
          marginTop: "20px",
          cursor: "pointer",
          background:
            location.pathname === "/dashboard"
              ? "#4B0082"
              : "transparent",
          color:
            location.pathname === "/dashboard"
              ? "#fff"
              : "#000",
          borderRadius: "10px",
        }}
      >
        🏠 Dashboard
      </div>

      <div
        onClick={() => navigate("/add-jewellery")}
        style={{
          padding: "12px",
          marginTop: "10px",
          cursor: "pointer",
          background:
            location.pathname === "/add-jewellery"
              ? "#4B0082"
              : "transparent",
          color:
            location.pathname === "/add-jewellery"
              ? "#fff"
              : "#000",
          borderRadius: "10px",
        }}
      >
        ➕ Add Jewellery
      </div>

      <div
  onClick={() => navigate("/manage-jewellery")}
  style={{
    padding: "12px",
    marginTop: "10px",
    cursor: "pointer",
    background:
      location.pathname === "/manage-jewellery"
        ? "#4B0082"
        : "transparent",
    color:
      location.pathname === "/manage-jewellery"
        ? "#fff"
        : "#000",
    borderRadius: "10px",
  }}
>
  💍 Manage Jewellery
</div>
<div
  onClick={() => navigate("/manage-bookings")}
  style={{
    padding: "12px",
    marginTop: "10px",
    cursor: "pointer",
    background:
      location.pathname === "/manage-bookings"
        ? "#4B0082"
        : "transparent",
    color:
      location.pathname === "/manage-bookings"
        ? "#fff"
        : "#000",
    borderRadius: "10px",
  }}
>
  📖 Manage Bookings
</div>


      <div
        onClick={() => navigate("/add-popular-jewellery")}
        style={{
          padding: "12px",
          marginTop: "10px",
          cursor: "pointer",
          background:
            location.pathname === "/add-popular-jewellery"
              ? "#4B0082"
              : "transparent",
          color:
            location.pathname === "/add-popular-jewellery"
              ? "#fff"
              : "#000",
          borderRadius: "10px",
        }}
      >
        ➕ Add Popular Jewellery
      </div>
      <div
  onClick={() => navigate("/manage-popular-jewellery")}
  style={{
    padding: "12px",
    marginTop: "10px",
    cursor: "pointer",
    background:
      location.pathname === "/manage-popular-jewellery"
        ? "#4B0082"
        : "transparent",
    color:
      location.pathname === "/manage-popular-jewellery"
        ? "#fff"
        : "#000",
    borderRadius: "10px",
  }}
>
  💍 Manage Popular Jewellery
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

export default AdminSidebar;