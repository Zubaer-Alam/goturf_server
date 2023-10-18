const mongoose = require("mongoose");

const turfProfileSchema = new mongoose.Schema({
  turf_id: {
    type: String,
    required: true,
    unique: true,
  },
  turf_logo: {
    type: String,
    required: true,
  },
  turf_ground: {
    type: [String],
    required: true,
  },
  turf_slot: {
    day: {
      type: [String],
    },
    night: {
      type: [String],
    },
    evening: {
      type: [String],
    },
  },
  turf_gallery: {
    type: [String],
    validate: {
      validator: (array) => array.length <= 5,
      message: "Max 5 images",
    },
  },
  turf_faq: {
    type: [String],
  },
  turf_license: {
    type: String,
    required: true,
  },
  turf_owner_nid: {
    type: String,
    required: true,
  },
  status: {
    type: Boolean,
    required: true,
    default: false,
  },
});

module.exports = mongoose.model("turfProfile", turfProfileSchema);
