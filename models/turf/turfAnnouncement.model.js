const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    turf_id: { type: String, required: true, unique: true },
    
    status: { type: Boolean, default: false },

    text: { type: String },
    image: { type: String },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Announcement", announcementSchema);
