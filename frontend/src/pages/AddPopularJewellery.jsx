import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import jewelb from "../assets/categories/jewelb.jpg";
import AdminSidebar from "../components/AdminSidebar";
const AddPopularJewellery = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setImage(reader.result);
      };

      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
         "http://localhost:5000/api/popular-jewellery/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            price,
            image,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Popular Jewellery Added Successfully");

        setName("");
        setPrice("");
        setImage("");

        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };

  return(
 <div
  style={{
    display: "flex",
    minHeight: "100vh",
    backgroundImage: `url(${jewelb})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
    <AdminSidebar />

    <div
      style={{
        marginLeft: "250px",
        width: "calc(100% - 250px)",
        padding: "20px",
      }}
    >
  <button
  onClick={() => navigate("/dashboard")}
  style={{
    position: "absolute",
    top: "20px",
    left: "340px",
    background: "#fff",
    border: "none",
    borderRadius: "50%",
    width: "45px",
    height: "45px",
    fontSize: "24px",
    cursor: "pointer",
    zIndex: 999,
  }}
>
  ←
</button>
      <div
        style={{
          maxWidth: "600px",
          margin: "auto",
         background: "transparent",
          padding: "30px",
          borderRadius: "15px",
        }}
      >
        <h2
          style={{
  textAlign: "center",
  color: "#00bfff",
  fontSize: "42px",
  fontWeight: "bold",
  marginBottom: "25px",
  textShadow: "2px 2px 8px rgba(0,0,0,0.8)",
}}
        >
          Add Popular Jewellery
        </h2>

        <form onSubmit={handleSubmit}>
          <label style={{ color: "#ff69b4" }}>
            Jewellery Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <label style={{ color: "#ff69b4" }}>Price</label>

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <label style={{ color: "#ff69b4" }}>Select Image</label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
            style={{
              width: "100%",
              marginBottom: "20px",
            }}
          />

          {image && (
            <img
              src={image}
              alt="preview"
              style={{
                width: "250px",
                height: "250px",
                objectFit: "cover",
                display: "block",
                margin: "auto",
                marginBottom: "20px",
              }}
            />
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "#4B0082",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Save Popular Jewellery
          </button>
        </form>
      </div>
        </div>
  </div>
);
};

export default AddPopularJewellery;