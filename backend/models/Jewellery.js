const mongoose = require("mongoose");

const jewellerySchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  image: String,
});

module.exports = mongoose.model(
  "Jewellery",
  jewellerySchema
);