const express = require("express");
const app = express();
require("dotenv").config();
const bcrypt = require("bcrypt");
const router = express.Router();
const Complaint = require("../model/complaint");
const { jwtAuthMiddleware, generateToken } = require("../JWT");

// ✅ Token verification route
router.get("/verify", jwtAuthMiddleware, (req, res) => {
  res.status(200).json({ valid: true });
});

router.post("/login", async (req, res) => {
  try {
    const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
    const { username, password } = req.body;

    if (!ADMIN_USERNAME) {
      return res.status(401).json({ error: "Invalid username" });
    }

    const isMatch = await bcrypt.compare(password, ADMIN_PASSWORD);

    if (!isMatch) {
      return res.status(401).json({ error: "Invalid password" });
    }

    const token = generateToken({
      username: ADMIN_USERNAME,
      password: ADMIN_PASSWORD,
    });

    res.status(200).json({
      message: "Admin login successful",
      token: token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error });
  }
});

router.get("/complaints", jwtAuthMiddleware, async (req, res) => {
  try {
    const data = await Complaint.find();
    // console.log(data);
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error });
  }
});

router.put("/complaint/:id", jwtAuthMiddleware, async (req, res) => {
  try {
    const complaintId = req.params.id;
    const updatedComplaint = await Complaint.findByIdAndUpdate(
      complaintId,
      { status: "Resolved" },
      { new: true }
    );
    if (!updatedComplaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.json({status : updatedComplaint.status})
  } catch (error) {
 console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
module.exports = router;
