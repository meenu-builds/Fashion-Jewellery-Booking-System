import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import anklet1 from "../assets/categories/anklet1.jpg";
import chain1 from "../assets/categories/chain1.jpg";
import ring1 from "../assets/categories/ring1.jpg";
import bangle1 from "../assets/categories/bangle1.jpg";
import earring1 from "../assets/categories/earring1.jpg";
import jewelleryset1 from "../assets/categories/jewelleryset1.jpg";
const bannerImages = [
  ring1,
  chain1,
  earring1,
  bangle1,
];
const Home = () => {
  const navigate = useNavigate();

  const [popularJewellery, setPopularJewellery] = useState([]);
  const [currentImage, setCurrentImage] = useState(0);
  useEffect(() => {
    fetchPopularJewellery();
  }, []);
  useEffect(() => {
  const interval = setInterval(() => {
    setCurrentImage((prev) =>
      prev === bannerImages.length - 1
        ? 0
        : prev + 1
    );
  }, 3000);

  return () => clearInterval(interval);
}, []);

  const fetchPopularJewellery = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/popular-jewellery"
      );

      const data = await response.json();

      setPopularJewellery(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        padding: "20px",
      }}
    >
      <h2
        style={{
          color: "#4B0082",
          marginBottom: "10px",
        }}
      >
        Welcome 👋
      </h2>

      <p>Discover beautiful jewellery for every occasion</p>

      <div
  style={{
    marginTop: "20px",
    backgroundImage: `url(${bannerImages[currentImage]})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "#fff",
    borderRadius: "15px",
    padding: "80px 30px",
    position: "relative",
  }}
>
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "rgba(0,0,0,0.4)",
      borderRadius: "15px",
    }}
  />

  <div
    style={{
      position: "relative",
      zIndex: 1,
    }}
  >
    <h1
  style={{
    color: "#00c3ff",
    fontSize: "45px",
    fontWeight: "bold",
    textShadow:
      "2px 2px 8px rgba(0,0,0,0.5)",
  }}
>
  Shine Brighter Every Moment ✨
</h1>

    <p>
      Elegant jewellery for every occasion
    </p>
  </div>
</div>

      <h3
        style={{
          marginTop: "30px",
          color: "#4B0082",
        }}
      >
        Categories
      </h3>

      <div
  style={{
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",
    gap: "20px",
    marginTop: "20px",
  }}
>
  {[
    { image: chain1, name: "Chain" },
    { image: ring1, name: "Ring" },
    { image: bangle1, name: "Bangle" },
    { image: earring1, name: "Earring" },
    { image: anklet1, name: "Anklet" },
    { image: jewelleryset1, name: "Jewellery Set" },
  ].map((item, index) => (
    <div
      key={index}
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
  onClick={() =>
    navigate(`/category/${item.name}`)
  }
  style={{
    width: "100%",
    height: "180px",
    objectFit: "cover",
    cursor: "pointer",
  }}
/>

      <h3
  onClick={() =>
    navigate(`/category/${item.name}`)
  }
  style={{
    textAlign: "center",
    padding: "15px",
    margin: 0,
    color: "#4B0082",
    cursor: "pointer",
  }}
>
  {item.name}
</h3>
    </div>
  ))}
</div>
      <h3
        style={{
          marginTop: "35px",
          color: "#4B0082",
        }}
      >
        Popular Jewellery
      </h3>

      {popularJewellery.length === 0 ? (
        <h3>No Popular Jewellery Available</h3>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {popularJewellery.map((item) => (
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
  height: "380px",
  objectFit: "fill",
  
}}
              />

              <div style={{ padding: "15px" }}>
  <h3>{item.name}</h3>

  <p
    style={{
      color: "#4B0082",
      fontWeight: "bold",
      fontSize: "18px",
    }}
  >
    ₹{item.price}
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
      marginTop: "10px",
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
  );
};

export default Home;