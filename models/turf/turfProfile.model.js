const mongoose = require("mongoose");

const turfProfileSchema = new mongoose.Schema({
  turf_id: { type: String, required: true, unique: true },

  status: { type: String, default: "draft" },

  basic: {
    turf_logo: { type: String },
    about: { type: String },
    location: { type: String },
    owner_name: { type: String },
    owner_nid: { type: String },
    license: { type: String },
    facilities: { type: [String] },
  },

  grounds: [
    {
      sportsType: { type: String },
      groundName: { type: String },
      description: { type: String },
      images: { type: [String] },

      slots: {
        day: {
          price: { type: Number },
          schedule: { startTime: { type: String }, endTime: { type: String } },
        },
        night: {
          price: { type: Number },
          schedule: { startTime: { type: String }, endTime: { type: String } },
        },
        evening: {
          price: { type: Number },
          schedule: { startTime: { type: String }, endTime: { type: String } },
        },
      },
    },
  ],

  turf_gallery: {
    type: [String],
    validate: {
      validator: (array) => array.length <= 4,
      message: "Max 4 images",
    },
  },

  accounts: {
    bank: {
      name: { type: String },
      branch: { type: String },
      account_number: { type: String },
    },
    bkash: {
      isPersonal: { type: Boolean },
      number: { type: String },
    },
    nagad: {
      isPersonal: { type: Boolean },
      number: { type: String },
    },
  },
  faq: { type: [String] },
});

module.exports = mongoose.model("turfProfile", turfProfileSchema);
