const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema({
  announcement_id: {
    type: String,
    required: true,
  },
  turf_id: {
    type: String,
    required: true,
    unique: true,
  },
  time: {
    type: String,
  },
  text: {
    type: String,
  },
  image: {
    type: String,
  },
  status: {
    type: Boolean,
    required: true,
    default: false,
  },
});

module.exports = mongoose.model("Announcement", announcementSchema);
