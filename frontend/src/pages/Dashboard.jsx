import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import adminImage from "../assets/admin.jpg";
import blue from "../assets/categories/blue.jpg";
const Dashboard = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [showProfile, setShowProfile] = useState(false);
  const [jewelleryCount, setJewelleryCount] = useState(0);
  useEffect(() => {
  getBookings();
  getTotalJewellery();
}, []);

  const getBookings = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings"
      );

      const data = await response.json();

      setBookings(data);
    } catch (error) {
      console.log(error);
    }
  };
  const getTotalJewellery = async () => {
  try {
    const jewelleryResponse = await fetch(
      "http://localhost:5000/api/jewellery"
    );

    const jewelleryData =
      await jewelleryResponse.json();

    const popularResponse = await fetch(
      "http://localhost:5000/api/popular-jewellery"
    );

    const popularData =
      await popularResponse.json();

    setJewelleryCount(
      jewelleryData.length +
      popularData.length
    );
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div
  style={{
    display: "flex",
    minHeight: "100vh",
    backgroundImage: `url(${blue})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
      }}
    >
      <button
  onClick={() => navigate("/admin-login")}
  style={{
    position: "absolute",
    top: "10px",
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
      {/* Sidebar */}
      {/* Sidebar */}
<div
  style={{
    width: "250px",
backgroundSize: "cover",
backgroundPosition: "center",
position: "relative",
overflow: "hidden",
    padding: "20px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  }}
>
  <div
  style={{
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.35)",
    zIndex: 1,
  }}
></div>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "40px",
    }}
  >
    <h2>💎</h2>

    <div>
      <h3
        style={{
          margin: 0,
          color: "#fff",
    position: "relative",
    zIndex: 2,
    textShadow: "1px 1px 5px rgba(0,0,0,0.8)",
        }}
      >
        Jewellery
      </h3>

      <small
  style={{
    color: "#fff",
    position: "relative",
    zIndex: 2,
    fontWeight: "bold",
    textShadow: "1px 1px 5px rgba(0,0,0,0.8)",
  }}
>
  Admin Panel
</small>
    </div>
  </div>

  <div
    style={{
      background: "#4B0082",
      color: "#fff",
      padding: "12px",
      borderRadius: "10px",
      marginBottom: "10px",
      cursor: "pointer",
      position: "relative",
    zIndex: 2,
    fontWeight: "bold",
    textShadow: "1px 1px 5px rgba(0,0,0,0.8)",
    backdropFilter: "blur(4px)",
    }}
  >
    📊 Dashboard
  </div>

  <div
    onClick={() => navigate("/add-jewellery")}
    style={{
      padding: "12px",
      marginBottom: "10px",
      cursor: "pointer",
      position: "relative",
    zIndex: 2,
     color: "#fff",
    fontWeight: "bold",
    textShadow: "1px 1px 5px rgba(0,0,0,0.8)",
    }}
  >
    ➕ Add Jewellery
  </div>

 <div
  onClick={() =>
    navigate("/manage-jewellery")
  }
  style={{
    padding: "12px",
    marginBottom: "10px",
    cursor: "pointer",
    position: "relative",
    zIndex: 2,
    color: "#fff",
    fontWeight: "bold",
    textShadow: "1px 1px 5px rgba(0,0,0,0.8)",
  }}
>
  💍 Manage Jewellery
</div>

  <div
  onClick={() => navigate("/manage-bookings")}
  style={{
    padding: "12px",
    marginBottom: "10px",
    cursor: "pointer",
    position: "relative",
    zIndex: 2,
    color: "#fff",
    fontWeight: "bold",
    textShadow: "1px 1px 5px rgba(0,0,0,0.8)",
  }}
>
  📖 Manage Bookings
</div>
    <div
  onClick={() => navigate("/add-popular-jewellery")}
  style={{
    padding: "12px",
    marginBottom: "10px",
    cursor: "pointer",
    position: "relative",
    zIndex: 2,
    color: "#fff",
    fontWeight: "bold",
    textShadow: "1px 1px 5px rgba(0,0,0,0.8)",
  }}
>
  ⭐ Add Popular Jewellery
</div>

<div
  onClick={() => navigate("/manage-popular-jewellery")}
  style={{
    padding: "12px",
    marginBottom: "10px",
    cursor: "pointer",
    position: "relative",
    zIndex: 2,
    color: "#fff",
    fontWeight: "bold",
    textShadow: "1px 1px 5px rgba(0,0,0,0.8)",
  }}
>
  🌟 Manage Popular Jewellery
</div>
  <div
  onClick={() => navigate("/")}
  style={{
    padding: "12px",
    marginTop: "10px",
    color: "red",
    cursor: "pointer",
    position: "relative",
    zIndex: 2,
    fontWeight: "bold",
    textShadow: "1px 1px 5px rgba(0,0,0,0.8)",
  }}
>
  🚪 Logout
</div>
</div>

      {/* Main Content */}
      {/* Main Content */}
{/* Main Content */}
<div
  style={{
    flex: 1,
    padding: "25px",
    position: "relative",
    overflow: "hidden",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div
  style={{
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.55)",
    zIndex: 0,
  }}
></div>
       {/* Jewellery Decorations */}


      {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <h2
  style={{
    color: "#00bfff",
    position: "relative",
    zIndex: 2,
    textShadow: "1px 1px 5px rgba(0,0,0,0.8)",
  }}
>
  Admin Dashboard
</h2>

          <div
  style={{
    position: "relative",
  }}
>
  <img
  src={adminImage}
  alt="admin"
  onClick={() =>
    setShowProfile(!showProfile)
  }
  style={{
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    cursor: "pointer",
    border: "3px solid #4B0082",
  }}
/>

  {showProfile && (
    <div
      style={{
        position: "absolute",
        top: "60px",
        right: "0",
        background: "#fff",
        width: "250px",
        borderRadius: "12px",
        boxShadow:
          "0 0 15px rgba(0,0,0,0.15)",
        padding: "20px",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "15px",
        }}
      >
        <img
  src={adminImage}
  alt="admin"
  onClick={() =>
    setShowProfile(!showProfile)
  }
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            cursor:"pointer",
            position:"relative",
            zIndex:10,
          }}
        />

        <h3
          style={{
            marginTop: "10px",
            marginBottom: "5px",
          }}
        >
          Admin
        </h3>

        <p
          style={{
            color: "gray",
            fontSize: "14px",
          }}
        >
          admin@gmail.com
        </p>
      </div>

      <hr />

      <div
        style={{
          padding: "10px",
          cursor: "pointer",
        }}
      >
        🔑 Change Password
      </div>

      <div
        onClick={() => navigate("/")}
        style={{
          padding: "10px",
          cursor: "pointer",
          color: "red",
        }}
      >
        🚪 Logout
      </div>
    </div>
  )}
</div>
        </div>

        {/* Statistics Cards */}
       {/* Statistics Cards */}
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(5,1fr)",
    gap: "20px",
    position: "relative",
    zIndex: 2,
  }}
>
  {/* Total Jewellery */}
  <div
    style={{
      padding: "20px",
      textAlign: "center",
    }}
  >
    <h3 style={{ color: "#ff69b4" }}>
      Total Jewellery
    </h3>

    <h1
      style={{
        color: "#fff",
        fontSize: "50px",
        marginTop: "10px",
      }}
    >
      {jewelleryCount}
    </h1>
  </div>

  {/* Total Bookings */}
  <div
    style={{
      padding: "20px",
      textAlign: "center",
    }}
  >
    <h3 style={{ color: "#ff69b4" }}>
      Total Bookings
    </h3>

    <h1
      style={{
        color: "#fff",
        fontSize: "50px",
        marginTop: "10px",
      }}
    >
      {bookings.length}
    </h1>
  </div>

  {/* Approved */}
  <div
    style={{
      padding: "20px",
      textAlign: "center",
    }}
  >
    <h3 style={{ color: "#ff69b4" }}>
      Approved
    </h3>

    <h1
      style={{
        color: "#fff",
        fontSize: "50px",
        marginTop: "10px",
      }}
    >
      {
        bookings.filter(
          (item) =>
            item.status === "Approved"
        ).length
      }
    </h1>
  </div>

  {/* Pending */}
  <div
    style={{
      padding: "20px",
      textAlign: "center",
    }}
  >
    <h3 style={{ color: "#ff69b4" }}>
      Pending
    </h3>

    <h1
      style={{
        color: "#fff",
        fontSize: "50px",
        marginTop: "10px",
      }}
    >
      {
        bookings.filter(
          (item) =>
            item.status === "Pending"
        ).length
      }
    </h1>
  </div>

  {/* Rejected */}
  <div
    style={{
      padding: "20px",
      textAlign: "center",
    }}
  >
    <h3 style={{ color: "#ff69b4" }}>
      Rejected
    </h3>

    <h1
      style={{
        color: "#fff",
        fontSize: "50px",
        marginTop: "10px",
      }}
    >
      {
        bookings.filter(
          (item) =>
            item.status === "Rejected"
        ).length
      }
    </h1>
  </div>
</div>

        {/* Recent Bookings */}
        <div
  style={{
    position: "relative",
    zIndex: 9999,
    marginTop: "30px",
    opacity: 1,
  }}
>
  <h2
    style={{
      marginBottom: "20px",
      color: "#ff69b4",
      textAlign: "center",
    }}
  >
    Recent Bookings
  </h2>

          <table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    color: "#395f64",
    borderRadius: "12px",
    overflow: "hidden",
    textAlign: "center",
  }}
>
            <thead>
  <tr
    style={{
      background: "#4B0082",
      color: "white",
    }}
  >
    <th style={{ padding: "15px", textAlign: "center" }}>
  Image
</th>

<th style={{ padding: "15px", textAlign: "center" }}>
  User
</th>

<th style={{ padding: "15px", textAlign: "center" }}>
  Jewellery
</th>

<th style={{ padding: "15px", textAlign: "center" }}>
  Date
</th>

<th style={{ padding: "15px", textAlign: "center" }}>
  Status
</th>
  </tr>
</thead>

            <tbody>
  {bookings.slice(0, 5).map((item) => (
    <tr key={item._id}>
     <td
  style={{
    padding: "15px",
    textAlign: "center",
    verticalAlign: "middle",
    color: "#000",
     fontWeight: "700",
  }}
>
  <img
    src={item.image}
    alt={item.jewelleryName}
    style={{
      width: "60px",
      height: "60px",
      objectFit: "cover",
      borderRadius: "8px",
    }}
  />
</td>
      <td
  style={{
    padding: "15px",
    textAlign: "center",
    verticalAlign: "middle",
    color: "#000",
     fontWeight: "700",
  }}
>
        {item.customerName}
      </td>

      <td
  style={{
    padding: "15px",
    textAlign: "center",
    verticalAlign: "middle",
    color: "#000",
     fontWeight: "700",
  }}
>
        {item.jewelleryName}
      </td>

      <td
  style={{
    padding: "15px",
    textAlign: "center",
    verticalAlign: "middle",
   color: "#000",
     fontWeight: "700",
  }}
>
        {item.bookingDate}
      </td>

      <td
  style={{
    padding: "15px",
    textAlign: "center",
    verticalAlign: "middle",
     
    color:
      item.status === "Approved"
        ? "green"
        : item.status === "Rejected"
        ? "#ff69b4"
        : "orange",
    fontWeight: "bold",
  }}
>
  {item.status || "Pending"}
</td>
    </tr>
  ))}
</tbody>
          </table>
        </div>
      </div>
    </div>
    
  );
};

export default Dashboard;