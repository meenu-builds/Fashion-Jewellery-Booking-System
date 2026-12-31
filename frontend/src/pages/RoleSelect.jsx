import React from "react";
import { useNavigate } from "react-router-dom";
import jewelleryset1 from "../assets/categories/back.jpg";

const RoleSelect = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
       justifyContent: "flex-start",
        alignItems: "center",
        backgroundImage: `url(${jewelleryset1})`,
backgroundSize: "cover",
backgroundPosition: "center",
backgroundRepeat: "no-repeat",
 paddingLeft: "80px",
      }}
    >
      <div
        style={{
          width: "450px",
          display: "flex",
          background: "rgba(255,255,255,0.15)",
backdropFilter: "blur(10px)",
          borderRadius: "25px",
          overflow: "hidden",
          boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
        }}
      >
        {/* Left Side Image */}
        

        {/* Right Side Content */}
        <div
          style={{
            flex: 1,
            padding: "50px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1
  style={{
    color: "#FFD700",
    fontFamily:
      "'Playfair Display', serif",
    fontSize: "45px",
    fontWeight: "bold",
    letterSpacing: "2px",
    textShadow:
      "2px 2px 8px rgba(0,0,0,0.3)",
  }}
>
  Fashion Jewellery Booking System
</h1>

          <p
            style={{
              color: "#777",
              marginBottom: "30px",
              fontSize: "17px",
              textAlign: "center",
              lineHeight: "28px",
            }}
          >
            Welcome! Choose your role
          </p>

          <button
            onClick={() => navigate("/user-login")}
            style={{
              width: "240px",
              padding: "14px",
              marginBottom: "18px",
              border: "none",
              borderRadius: "12px",
              background: "#4B0082",
              color: "#fff",
              fontSize: "17px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            User Login
          </button>

          <button
            onClick={() => navigate("/admin-login")}
            style={{
              width: "240px",
              padding: "14px",
              border: "none",
              borderRadius: "12px",
              background: "#E91E63",
              color: "#fff",
              fontSize: "17px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Admin Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;