const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await User.findOne({
      username,
    });

    if (existingUser) {
      return res.json({
        success: false,
        message: "Username already exists",
      });
    }

    const user = new User({
      username,
      password,
    });

    await user.save();

    res.json({
      success: true,
      message: "User Registered",
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({
      username,
      password,
    });

    if (!user) {
      return res.json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;