import AdminSidebar from "../components/AdminSidebar";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ManageBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  const getBookings = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings"
      );

      const data = await response.json();

      console.log("BOOKINGS =", data);

      setBookings(data);
    } catch (error) {
      console.log("GET ERROR =", error);
    }
  };

  useEffect(() => {
    getBookings();
  }, []);

  

      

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
    <AdminSidebar />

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
          color: "#00bfff",
          fontSize: "42px",
          fontWeight: "bold",
          marginBottom: "30px",
          textAlign: "center",
        }}
      >
        Manage Bookings
      </h2>

      {bookings.length === 0 ? (
        <h3 style={{ color: "#fff" }}>
          No Bookings Found
        </h3>
      ) : (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "20px",
    }}
  >
    {bookings.map((item) => (
          <div
            key={item._id}
            style={{
  background: "#e5e5e5",
  padding: "20px",
  borderRadius: "15px",
  minHeight: "520px",
  boxShadow:
    "0 4px 15px rgba(0,0,0,0.1)",
  borderLeft: "6px solid #ff69b4",
}}
          >
            <img
              src={item.image}
              alt={item.jewelleryName}
              style={{
  width: "150px",
  height: "150px",
  objectFit: "cover",
  borderRadius: "12px",
  marginBottom: "15px",
  border: "3px solid #ff69b4",
}}
            />

            <h3
  style={{
    color: "red",
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "10px",
  }}
>
  {item.jewelleryName}
</h3>

            <p>
  <b>User:</b>{" "}
  <span style={{ color: "#000" }}>
    {item.username}
  </span>
</p>

            <p>
  <b>Customer:</b>{" "}
  <span style={{ color: "#000" }}>
    {item.customerName}
  </span>
</p>

            <p>
  <b>Phone:</b>{" "}
  <span style={{ color: "#000" }}>
    {item.phone}
  </span>
</p>

            <p>
  <b>Address:</b>{" "}
  <span style={{ color: "#000" }}>
    {item.address}
  </span>
</p>


            

            <p>
  <b>Price:</b>{" "}
  <span style={{ color: "#000" }}>
    ₹{item.price}
  </span>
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
                ))}
      </div>
      )}
        </div>
  </div>
);
};

export default ManageBookings;

