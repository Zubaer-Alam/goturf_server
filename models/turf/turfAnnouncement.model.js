const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    status: { type: Boolean, required: true, default: false },

    announcement_id: { type: String, required: true },
    turf_id: { type: String, required: true, unique: true },

    text: { type: String },
    image: { type: String },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Announcement", announcementSchema);
