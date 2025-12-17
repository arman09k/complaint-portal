// routes/complaintRoutes.js
const express = require("express");
const router = express.Router();
const Complaint = require("../model/complaint");
const upload = require("../upload");




router.post("/complaint", upload.array("images", 5), async (req, res) => {
  try {
    const { subject, description } = req.body;

    if (!subject || !description) {
      return res.status(400).json({ error: "Subject and description are required" });
    }

    const imagePaths = req.files ? req.files.map((f) => f.path) : [];
    const trackingId = "CPL-" + Date.now() + "-" + Math.random().toString(36).substr(2, 5).toUpperCase();

    const newComplaint = new Complaint({
      subject,
      description,
      images: imagePaths,
      trackingId,
    });

    await newComplaint.save();

    res.status(201).json({
      message: "Complaint submitted successfully",
      trackingId: newComplaint.trackingId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});



// ✅ GET: Get all complaints
router.get("/:trackingId", async (req, res) => {
  try {
    const { trackingId } = req.params;
    const complaint = await Complaint.findOne({ trackingId });

    if (!complaint) {
      return res.status(404).json({ error: "Complaint not found" });
    }

    res.status(200).json(complaint);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
