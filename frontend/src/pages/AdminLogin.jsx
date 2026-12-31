import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import admin from "../assets/admin.jpg";
const AdminLogin = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      username === "123" &&
      password === "456"
    ) {
      alert("Admin Login Successful");
      navigate("/dashboard");
    } else {
      alert("Invalid Admin Credentials");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#4B0082,#7b2cbf)",
      }}
    >
      <button
  onClick={() => navigate("/")}
  style={{
    background: "none",
    border: "none",
    fontSize: "28px",
    cursor: "pointer",
    color: "#4B0082",
    marginBottom: "20px",
  }}
>
  ←
</button>
      <form
        onSubmit={handleLogin}
        style={{
          width: "400px",
          background: "#fff",
          padding: "35px",
          borderRadius: "15px",
          boxShadow: "0 0 20px rgba(0,0,0,0.2)",
        }}
      >
        <h1
  style={{
    textAlign: "center",
    color: "#00ff6a",
    fontSize: "42px",
    fontWeight: "bold",
    letterSpacing: "2px",
    fontFamily: "cursive",
    textShadow:
      "2px 2px 8px rgba(0,0,0,0.3)",
  }}
>
  Admin Login
</h1>

<img
  src={admin}
  alt="Admin"
  style={{
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    display: "block",
    margin: "15px auto",
    border: "4px solid #ff69b4",
    objectFit: "cover",
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.3)",
  }}
/>

        <input
          type="text"
          placeholder="Admin Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          required
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="password"
          placeholder="Admin Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            background: "#4B0082",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Login
        </button>

        <div
          style={{
            marginTop: "20px",
            textAlign: "center",
            color: "#666",
          }}
        >
          Admin Access Only
        </div>
      </form>
    </div>
  );
};

export default AdminLogin;