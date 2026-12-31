import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import jewelb from "../assets/categories/jewelb.jpg";
import AdminSidebar from "../components/AdminSidebar";
const AddJewellery = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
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
      "http://localhost:5000/api/jewellery/add",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          category,
          price,
          image,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      alert("Jewellery Added Successfully");

      setName("");
      setCategory("");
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
    color: "#00bfff",
    fontSize: "42px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "30px",
    textShadow: "2px 2px 8px rgba(0,0,0,0.8)",
  }}
>
  Add Jewellery
</h2>

        <form onSubmit={handleSubmit}>
          <label style={{ color: "#fff" }}>
  Jewellery Name
</label>

          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              marginBottom: "15px",
            }}
          />

         <label style={{ color: "#fff" }}>
  Category
</label>


          <input
            type="text"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              marginBottom: "15px",
            }}
          />

          <label style={{ color: "#fff"  }}>
  Price
</label>
          <input
            type="text"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
            required
            style={{
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  backgroundColor: "#fff",
  color: "#000",
  border: "none",
  outline: "none",
  borderRadius: "3px",

}}
          />

          <label style={{ color: "#fff" }}>
  Select Image
</label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
            style={{
              width: "100%",
              marginTop: "10px",
              marginBottom: "20px",
            }}
          />

          {image && (
            <div
              style={{
                textAlign: "center",
                marginBottom: "20px",
              }}
            >
              <img
                src={image}
                alt="Preview"
                style={{
                  width: "250px",
                  height: "250px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                }}
              />
            </div>
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "#ff69b4",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Save Jewellery
          </button>
        </form>
      </div>
        </div>
  </div>
);
};

export default AddJewellery;