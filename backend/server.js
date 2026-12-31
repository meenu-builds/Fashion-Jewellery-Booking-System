const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/jewellery_app")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.get("/", (req, res) => {
  res.send("Jewellery Backend Running");
});

const userRoutes = require("./routes/userRoutes");
const jewelleryRoutes = require("./routes/jewelleryRoutes");

const popularJewelleryRoutes = require("./routes/popularJewelleryRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
console.log("BOOKING ROUTES IMPORTED");
app.use("/api/users", userRoutes);
app.use("/api/jewellery", jewelleryRoutes);

app.use("/api/popular-jewellery", popularJewelleryRoutes);
app.use("/api/bookings", bookingRoutes);
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});