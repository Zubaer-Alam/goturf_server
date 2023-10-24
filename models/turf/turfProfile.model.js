const mongoose = require("mongoose");

const turfProfileSchema = new mongoose.Schema({
  turf_id: { type: String, required: true, unique: true },

  status: { type: String },

  basic: {
    turf_logo: { type: String },
    about: { type: String },
    location: { type: String },
    owner_name: { type: String },
    owner_nid: { type: String },
    license: { type: String },
  },

  config: {
    ground: {
      type: [{ image: { type: String }, description: { type: String } }],
    },

    turf_slots: {
      day: { type: [String] },
      night: { type: [String] },
      evening: { type: [String] },
    },
  },

  turf_gallery: {
    type: [String],
    validate: {
      validator: (array) => array.length <= 5,
      message: "Max 5 images",
    },
  },

  accounts: {
    bank_account: {
      bank_name: { type: String },
      bank_branch: { type: String },
      account_number: { type: String },
    },
    bkash: {
      isPersonal: { type: Boolean },
      bkash_number: { type: String },
    },
    nagad: {
      isPersonal: { type: Boolean },
      nagad_number: { type: String },
    },
  },

  faq: { type: [String] },
});

module.exports = mongoose.model("turfProfile", turfProfileSchema);
