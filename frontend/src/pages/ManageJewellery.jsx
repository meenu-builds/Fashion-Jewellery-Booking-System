import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
const ManageJewellery = () => {
  const navigate = useNavigate();
  const [jewellery, setJewellery] = useState([]);
  
  const fetchJewellery = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/jewellery"
      );

      const data = await response.json();

      setJewellery(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchJewellery();
  }, []);

  const handleDelete = async (id) => {
    try {
      await fetch(
        `http://localhost:5000/api/jewellery/${id}`,
        {
          method: "DELETE",
        }
      );

      alert("Jewellery Deleted Successfully");

      fetchJewellery();
    } catch (error) {
      console.log(error);
    }
  };

  return (
  <div
    style={{
      display: "flex",
      minHeight: "100vh",
    }}
  >
    <AdminSidebar />

    <div
  style={{
    marginLeft: "270px",
    width: "calc(100% - 270px)",
    padding: "30px",
    boxSizing: "border-box",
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
    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
  }}
>
  ←
</button>
      <h2
        style={{
  color: "rgba(250, 110, 168, 0.95)",
  fontSize: "42px",
  fontWeight: "bold",
  textAlign: "center",
  marginBottom: "30px",
  letterSpacing: "2px",
  fontFamily: "cursive",
  textShadow: "2px 2px 8px rgba(0,0,0,0.3)",
}}
      >
        Manage Jewellery
      </h2>

      {jewellery.length === 0 ? (
        <h3 style={{ textAlign: "center" }}>
          No Jewellery Added
        </h3>
      ) : (
        <div
  style={{
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(320px,1fr))",
    gap: "25px",
    width: "100%",
  }}
>
          {jewellery.map((item) => (
            <div
              key={item._id}
              style={{
  background: "#fff",
  borderRadius: "15px",
  overflow: "hidden",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
}}
            >
              <img
  src={item.image}
  alt={item.name}
  style={{
    width: "100%",
    height: "280px",
    objectFit: "cover",
    display: "block",
  }}
/>

              <div style={{ padding: "15px" }}>
                <h3>{item.name}</h3>

                <p>
                  <b>Category:</b>{" "}
                  {item.category}
                </p>

                <p>
                  <b>Price:</b> ₹{item.price}
                </p>

                <button
                  onClick={() =>
                    handleDelete(item._id)
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "red",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Delete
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

export default ManageJewellery;