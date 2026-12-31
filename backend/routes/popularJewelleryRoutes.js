const express = require("express");
const router = express.Router();

const PopularJewellery = require("../models/PopularJewellery");

// Add Popular Jewellery
router.post("/add", async (req, res) => {
  try {
    const { name, price, image } = req.body;

    const newJewellery = new PopularJewellery({
      name,
      price,
      image,
    });

    await newJewellery.save();

    res.json({
      success: true,
      message: "Popular Jewellery Added Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// Get All Popular Jewellery
router.get("/", async (req, res) => {
  try {
    const data = await PopularJewellery.find();

    res.json(data);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// Delete Popular Jewellery
router.delete("/:id", async (req, res) => {
  try {
    await PopularJewellery.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Deleted Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;