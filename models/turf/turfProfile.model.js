const mongoose = require("mongoose");

const turfProfileSchema = new mongoose.Schema({
  turf_id: { type: String, required: true, unique: true },
  turf_logo: { type: String, required: true },
  turf_ground: {
    type: [{ image: { type: String }, description: { type: String } }],
    required: true,
  },

  turf_slot: {
    day: { type: [String] },
    night: { type: [String] },
    evening: { type: [String] },
  },

  turf_gallery: {
    type: [String],
    validate: {
      validator: (array) => array.length <= 5,
      message: "Max 5 images",
    },
  },

  turf_faq: { type: [String] },
  turf_license: { type: String, required: true },
  turf_owner_nid: { type: String, required: true },

  payment_method: {
    bank_account: {
      bank_name: { type: String, required: true },
      bank_branch: { type: String, required: true },
      account_number: { type: String, required: true },
    },
    bkash: {
      isPersonal: { type: Boolean, required: true },
      bkash_number: { type: String, required: true },
    },
    nagad: {
      isPersonal: { type: Boolean, required: true },
      nagad_number: { type: String, required: true },
    },
  },

  status: {
    type: Boolean,
    required: true,
    default: false,
  },
});

module.exports = mongoose.model("turfProfile", turfProfileSchema);
