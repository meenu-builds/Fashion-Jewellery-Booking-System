
import React, { useState } from "react";
import jewelb from "../assets/categories/jewelb.jpg";
import { useLocation, useNavigate } from "react-router-dom";

const BookJewellery = () => {

  const location = useLocation();

  console.log(location.state);

  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  

  const jewellery = location.state;

  const user = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  if (!jewellery) {
    return <h2>No Jewellery Selected</h2>;
  }

 const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("USER =", user);
  console.log("JEWELLERY =", jewellery);

  try {
    const response = await fetch(
      "http://localhost:5000/api/bookings/add",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName,
          phone,
          address,
          jewelleryName: jewellery?.name,
          price: jewellery?.price,
          image: jewellery?.image,
          userId: user?._id,
          username: user?.username,
        }),
      }
    );

    const data = await response.json();

    console.log("FULL RESPONSE =", JSON.stringify(data, null, 2));
alert(JSON.stringify(data, null, 2));

    if (data.success) {
      alert("Booking Successful");
      navigate("/home");
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.log("BOOKING ERROR =", error);
    alert("Server Error");
  }
};

  return (

    <div
      style={{

        minHeight: "100vh",

        backgroundImage: `url(${jewelb})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",

        padding: "30px",

      }}
    >
      <button
  onClick={() => navigate(-1)}
  style={{
    position: "absolute",
    top: "20px",
    left: "20px",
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

          

          padding: "30px",

          borderRadius: "15px",

        }}
      >

        <h2
          style={{
            textAlign: "center",
            color: "#ff1493",
            fontSize: "38px",
            marginBottom: "20px",
          }}
        >
          Book Jewellery 💎
        </h2>

        <form onSubmit={handleSubmit}>

          <label style={{ color: "gold", fontWeight: "bold" }}>
  Customer Name
</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) =>
              setCustomerName(e.target.value)
            }
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <label style={{ color: "gold", fontWeight: "bold" }}>
  Phone Number
</label>
          <input
            type="text"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <label style={{ color: "gold", fontWeight: "bold" }}>
  Address
</label>

          <textarea
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

         

          <h3
            style={{
              color: "red",
            }}
          >
            {jewellery?.name}
          </h3>

          <p
            style={{
              fontWeight: "bold",
            }}
          >
            ₹{jewellery?.price}
          </p>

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
              fontSize: "18px",
            }}
          >
            Confirm Booking
          </button>

        </form>

      </div>

    </div>

  );

};

export default BookJewellery;

