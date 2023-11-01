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
    facilities: { type: [String] },
  },

//   ground: [
//     {
//       sport: { type: String },
//       name: { type: String },
//       description: { type: String },
//       image: [{ type: String }],

//       slots: {
//         day: { price: { type: String }, schedule: { type: String } },
//         night: { price: { type: String }, schedule: { type: String } },
//         evening: { price: { type: String }, schedule: { type: String } },
//       },
//     },
//   ],

grounds: [
    {
      sportsType: { type: String },
      groundName: { type: String },
      groundDes: { type: String },
      groundIMG: { type: Array },
      groundConfig: {
        DayPrice: { type: String },
        NightPrice: { type: String },
        EveningPrice: { type: String },
        Night: [
          { startTime: { type: String }, endTime: { type: String }
        }],
        Day: [
          { startTime: { type: String }, endTime: { type: String }
        }],
        Evening: [
          { startTime: { type: String }, endTime: { type: String }
        }]
      }
    }
  ],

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
