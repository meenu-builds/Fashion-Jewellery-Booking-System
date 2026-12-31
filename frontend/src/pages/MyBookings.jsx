import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserSidebar from "../components/UserSidebar";
const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const user = JSON.parse(
      localStorage.getItem("loggedInUser")
    );

    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/user/${user._id}`
      );

      const data = await response.json();

      setBookings(data);
    } catch (error) {
      console.log(error);
    }
  };

 return (
  <div
   style={{
 background: "#ede9fe",
  borderRadius: "12px",
  padding: "20px",
  boxShadow:
    "0 0 10px rgba(0,0,0,0.1)",
}}
  >
    <UserSidebar />

    <div
  style={{
    marginLeft: "270px",
    padding: "20px",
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
  }}
>
  ←
</button>
      <h2
  style={{
    color: "#53126d",
    fontSize: "40px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "25px",
    textShadow:
      "2px 2px 8px rgba(0,0,0,0.2)",
  }}
>
  My Bookings
</h2>

      {bookings.length === 0 ? (
        <h3>No Bookings Found</h3>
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
          {bookings.map((item) => (
            <div
  key={item._id}
  style={{
    background: "#fff",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  }}
>
  <img
    src={item.image}
    alt={item.jewelleryName}
    style={{
      width: "180px",
      height: "180px",
      objectFit: "contain",
    }}
  />

  <div style={{ padding: "15px" }}>
    <h3>{item.jewelleryName}</h3>

    <p>
      <b>Price:</b> ₹{item.price}
    </p>

    <p>
      <b>Booked On:</b>{" "}
      {item.bookingDate
        ? new Date(item.bookingDate).toLocaleString()
        : "Not Available"}
    </p>

    <p>
      <b>Status:</b>{" "}
      <span
        style={{
          color:
            item.status === "Booked"
              ? "green"
              : item.status === "Cancelled"
              ? "red"
              : "orange",
          fontWeight: "bold",
        }}
      >
        {item.status}
      </span>
    </p>
  </div>
</div>
          ))}
        </div>
      )}
        </div>
  </div>
);
};

export default MyBookings;