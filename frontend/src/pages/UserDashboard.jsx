
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Home from "./Home";
import adminImage from "../assets/admin.jpg";
const UserDashboard = () => {
  const [showProfile, setShowProfile] =
    useState(false);

  const navigate = useNavigate();

  return (
    <>
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          background: "#d49d26",
          position: "relative",
        }}
      >
        <button
  onClick={() => navigate("/user-login")}
  style={{
    position: "absolute",
    top: "10px",
    left: "340px",
    background: "#fff",
    border: "none",
    borderRadius: "50%",
    width: "45px",
    height: "45px",
    fontSize: "24px",
    cursor: "pointer",
  }}
>
  ←
</button>
        {/* Profile Icon */}
        <img
          src={adminImage}
          alt="Profile"
          onClick={() =>
            setShowProfile(true)
          }
          style={{
            width: "55px",
            height: "55px",
            borderRadius: "50%",
            position: "absolute",
            top: "20px",
            right: "20px",
            cursor: "pointer",
            border: "3px solid white",
          }}
        />

        {/* Sidebar */}
        <div
          style={{
            width: "250px",
            background: "#ffd6e8",
            padding: "20px",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ color: "#660b61" }}>
                 💎 Jewellery Booking
          </h2>

          <div
            style={{
              background: "#4B0082",
              color: "#fff",
              padding: "12px",
              borderRadius: "10px",
              marginTop: "20px",
              cursor: "pointer",
            }}
          >
            🏠 Home
          </div>

          <div
            onClick={() =>
              navigate("/products")
            }
            style={{
              padding: "12px",
              marginTop: "10px",
              cursor: "pointer",
            }}
          >
            💍 Products
          </div>

          <div
            onClick={() =>
              navigate("/my-bookings")
            }
            style={{
              padding: "12px",
              marginTop: "10px",
              cursor: "pointer",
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

        {/* Content */}
        <div style={{ flex: 1 }}>
          <Home />
        </div>
      </div>

      {/* Profile Popup */}
      {showProfile && (
  <div
    style={{
      position: "absolute",
      top: "85px",
      right: "20px",
      zIndex: 100,
    }}
  
        >
          <div
            style={{
              width: "350px",
              background: "#fff",
              borderRadius: "20px",
              padding: "30px",
              textAlign: "center",
              boxShadow:
                "0 4px 20px rgba(0,0,0,0.3)",
            }}
          >
            <img
              src={adminImage}
              alt="Admin"
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                marginBottom: "15px",
              }}
            />

            <h2
              style={{
                margin: "10px 0",
                color: "#444",
              }}
            >
              Fashion Jewellery
            </h2>

            <p
              style={{
                color: "#888",
                marginBottom: "20px",
              }}
            >
              Admin
            </p>

            <p
              style={{
                color: "#555",
                marginBottom: "10px",
              }}
            >
              📧 meenu04@gmail.com
            </p>

            <p
              style={{
                color: "#555",
                marginBottom: "20px",
              }}
            >
              📞 8012332037
            </p>

            <h3
              style={{
                color: "#444",
                marginBottom: "20px",
              }}
            >
              Any Queries? Contact Admin
            </h3>

            <a
              href="https://wa.me/919842365145"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "block",
                width: "100%",
                padding: "12px",
                background: "green",
                color: "#fff",
                textDecoration: "none",
                borderRadius: "10px",
                marginBottom: "15px",
                fontWeight: "bold",
              }}
            >
              WhatsApp Admin
            </a>

            <button
              onClick={() =>
                setShowProfile(false)
              }
              style={{
                border: "none",
                background: "transparent",
                color: "#555",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default UserDashboard;

