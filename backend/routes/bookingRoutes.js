const express = require("express");
const router = express.Router();

console.log("BOOKING ROUTES LOADED");

const Booking = require("../models/Booking");

// =====================
// ADD BOOKING
// =====================
router.post("/add", async (req, res) => {
try {
const {
customerName,
phone,
address,
jewelleryName,
price,
image,
userId,
username,
} = req.body;


const newBooking = new Booking({
  customerName,
  phone,
  address,
  jewelleryName,
  price,
  image,
  userId,
  username,
  bookingDate: new Date(),
  status: "Booked",
});

await newBooking.save();

res.json({
  success: true,
  message: "Booking Added Successfully",
});


} catch (error) {
  console.log("BOOKING ERROR =", error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
});

// =====================
// GET ALL BOOKINGS
// =====================
router.get("/", async (req, res) => {
try {
const data = await Booking.find();


res.json(data);


} catch (error) {
  console.log("BOOKING ERROR =", error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
});

// =====================
// GET USER BOOKINGS
// =====================
router.get("/user/:userId", async (req, res) => {
try {
const data = await Booking.find({
userId: req.params.userId,
});


res.json(data);


} catch (error) {
  console.log("BOOKING ERROR =", error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
});

// =====================
// UPDATE STATUS
// =====================
router.put("/:id", async (req, res) => {
try {
const booking = await Booking.findByIdAndUpdate(
req.params.id,
{
status: req.body.status,
},
{
new: true,
}
);


if (!booking) {
  return res.status(404).json({
    success: false,
    message: "Booking Not Found",
  });
}

res.json({
  success: true,
  message: "Status Updated Successfully",
  booking,
});


} catch (error) {
  console.log("BOOKING ERROR =", error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
});

// =====================
// DELETE BOOKING
// =====================
router.delete("/:id", async (req, res) => {
try {
await Booking.findByIdAndDelete(req.params.id);


res.json({
  success: true,
  message: "Booking Deleted",
});


} catch (error) {
  console.log("BOOKING ERROR =", error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
});

module.exports = router;
