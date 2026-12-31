import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserSidebar from "../components/UserSidebar";
const Products = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchJewellery();
  }, []);

  const fetchJewellery = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/jewellery"
      );

      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
  <div
    style={{
      display: "flex",
      minHeight: "100vh",
      background: "#f5f5f5",
    }}
  >
    <UserSidebar />

    <div
  style={{
    marginLeft: "270px",
    flex: 1,
    padding: "20px",
    width: "calc(100% - 270px)",
  }}
>
      <button
      onClick={() => navigate(-1)}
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
      }}
    >
      ←
    </button>
      <h2
  style={{
    color: "#ff1493",
    fontSize: "40px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "25px",
    textShadow:
      "2px 2px 8px rgba(0,0,0,0.2)",
  }}
>
  All Jewellery Products
</h2>

      {products.length === 0 ? (
        <h3>No Jewellery Available</h3>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {products.map((item) => (
            <div
              key={item._id}
              style={{
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow:
                  "0 0 10px rgba(0,0,0,0.1)",
              }}
            >
              <img
  src={item.image}
  alt={item.name}
  style={{
    width: "100%",
    height: "250px",
    objectFit: "cover",
    cursor: "pointer",
  }}
/>

              <div style={{ padding: "15px" }}>
                <h3>{item.name}</h3>

                <p>
  <b>Category:</b> {item.category}
</p>
                <p>
                  <b>Price:</b> ₹{item.price}
                </p>

                <button
  onClick={() => {
    console.log(item);
    navigate("/book-jewellery", {
      state: item,
    });
  }}
  style={{
    width: "100%",
    padding: "10px",
    background: "#4B0082",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  Book Now
</button>
              </div>
            </div>
          ))}
        </div>
            )}
    </div>
  </div>
);
};

export default Products;