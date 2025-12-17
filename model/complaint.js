const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ["pending", "resolved"],
    default: "pending",
  },
  images: [String],
  
  trackingId: {
    type: String,
    required: true,
    unique: true,
  },
});

module.exports = mongoose.model("Complaint", complaintSchema);
