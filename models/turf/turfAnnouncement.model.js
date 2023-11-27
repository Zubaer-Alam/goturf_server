const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    turf_id: { type: String, required: true },

    status: { type: String, default: "pending" },

    text: { type: String, required: true },
    image: { type: String },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Announcement", announcementSchema);
