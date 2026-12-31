const express = require("express");
const router = express.Router();
const Jewellery = require("../models/Jewellery");

router.post("/add", async (req, res) => {
  try {
    const jewellery = new Jewellery(req.body);

    await jewellery.save();

    res.json({
      success: true,
      message: "Jewellery Added",
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/", async (req, res) => {
  const data = await Jewellery.find();

  res.json(data);
});

router.delete("/:id", async (req, res) => {
  await Jewellery.findByIdAndDelete(
    req.params.id
  );

  res.json({
    success: true,
  });
});

module.exports = router;