const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
{
customerName: {
type: String,
required: true,
},


phone: {
  type: String,
  required: true,
},

address: {
  type: String,
  required: true,
},

bookingDate: {
  type: Date,
  default: Date.now,
},

jewelleryName: {
  type: String,
  required: true,
},

price: {
  type: Number,
  required: true,
},

image: {
  type: String,
  required: true,
},

userId: {
  type: String,
  required: true,
},

username: {
  type: String,
  required: true,
},

status: {
  type: String,
  default: "Booked",
},


},
{
timestamps: true,
}
);

module.exports = mongoose.model(
"Booking",
bookingSchema
);
