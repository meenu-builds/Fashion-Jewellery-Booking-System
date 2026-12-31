
import React, {
  useEffect,
  useState,
} from "react";
import UserSidebar from "../components/UserSidebar";
import { useNavigate,useParams } from "react-router-dom";

const CategoryDetails = () => {
const navigate = useNavigate();
  const { name } = useParams();

  const [products, setProducts] =
    useState([]);

  useEffect(() => {
  fetchJewellery();

// eslint-disable-next-line
}, []);

  const fetchJewellery = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/jewellery"
      );

      const data =
        await response.json();

      const filtered =
        data.filter(
          (item) =>
            item.category
              .toLowerCase()
              ===
            name.toLowerCase()
        );

      setProducts(filtered);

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
        width: "calc(100% - 270px)",
        padding: "30px",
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
    zIndex: 999,
  }}
>
  ←
</button>
      <h1
        style={{
          color: "#ff1493",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        {name} Collection
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {products.map(
          (item) => (
            <div
              key={item._id}
              style={{
                background: "#fff",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow:
                  "0 0 10px rgba(0,0,0,0.1)",
              }}
            >
              <img
  src={item.image}
  alt={item.name}
  style={{
    width: "220px",
    height: "220px",
    objectFit: "cover",
    borderRadius: "12px",
    display: "block",
    margin: "0 auto",
  }}
/>

              <div
                style={{
                  padding: "15px",
                }}
              >
                <h3>
                  {item.name}
                </h3>

                <p>
                  ₹ {item.price}
                </p>

                <button
  onClick={() =>
    navigate("/book-jewellery", {
      state: item,
    })
  }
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
          )
        )}
            </div>
    </div>
  </div>
);
};

export default CategoryDetails;

