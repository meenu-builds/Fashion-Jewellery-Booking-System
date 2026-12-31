import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import RoleSelect from "./pages/RoleSelect";
import Register from "./pages/Register";
import UserLogin from "./pages/UserLogin";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import AddJewellery from "./pages/AddJewellery";
import ManageJewellery from "./pages/ManageJewellery";
import UserDashboard from "./pages/UserDashboard";
import Products from "./pages/Products";
import AddPopularJewellery from "./pages/AddPopularJewellery";
import ManagePopularJewellery from "./pages/ManagePopularJewellery";
import BookJewellery from "./pages/BookJewellery";
import MyBookings from "./pages/MyBookings";
import ManageBookings from "./pages/ManageBookings";
import CategoryDetails from "./pages/CategoryDetails";
console.log("APP LOADED");

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Role Selection */}
        <Route path="/" element={<RoleSelect />} />

        {/* User */}
        <Route path="/register" element={<Register />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/home" element={<UserDashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/book-jewellery" element={<BookJewellery />} />

        {/* Admin */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-jewellery" element={<AddJewellery />} />
        <Route path="/manage-jewellery" element={<ManageJewellery />} />
        <Route
          path="/add-popular-jewellery"
          element={<AddPopularJewellery />}
        />
        <Route
          path="/manage-popular-jewellery"
          element={<ManagePopularJewellery />}
        />
        <Route
  path="/my-bookings"
  element={<MyBookings />}
/>
<Route
  path="/manage-bookings"
  element={<ManageBookings />}
/>
<Route
  path="/category/:name"
  element={<CategoryDetails />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;