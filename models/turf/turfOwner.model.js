const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const validator = require("validator");

const turfSchema = new mongoose.Schema({
  turf_id: {
    type: String,
    required: true,
    unique: true,
  },

  status: { type: String, default: "pending" },

  fcm_token: { type: [String] },

  cover_photo: { type: String },
  turf_logo: { type: String },

  registration_data: {
    turfName: {
      type: String,
      required: true,
    },
    contactNumber: {
      type: String,
      required: true,
      unique: true,
    },
    division: {
      type: String,
      required: true,
    },
    district: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "Admin",
    },
  },
});

turfSchema.statics.register = async function (regData) {
  let currentDate = new Date().toJSON().slice(0, 10);
  let number = regData.contactNumber;

  number = number.replace(/^\+88/, "");

  const existingTurf = await this.findOne({
    "registration_data.contactNumber": number,
  });

  if (existingTurf) {
    throw Error("Turf with this number already exists");
  }

  if (!validator.isMobilePhone(number, "bn-BD")) {
    throw Error("Invalid Number");
  }

  if (!validator.isStrongPassword(regData.password)) {
    throw Error(
      "Please ensure your password contains at least 8 characters, including uppercase and lowercase letters, numbers, and special characters."
    );
  }

  const salt = await bcrypt.genSalt(10);
  regData.password = await bcrypt.hash(regData.password, salt);

  regData.contactNumber = number;

  const turf_id = new Date().getTime();

  await this.create({
    turf_id,
    registration_data: regData,
  });

  return turf_id;
};

turfSchema.statics.login = async function (number, password) {
  number = number.replace(/^\+88/, "");

  const turf = await this.findOne({
    "registration_data.contactNumber": number,
  });

  if (!turf) {
    throw Error("Incorrect Number");
  }
  const status = turf.status;
  if (status === "pending") {
    throw Error("Your request is not approved yet. Please wait for approval.");
  }
  const match = await bcrypt.compare(password, turf.registration_data.password);
  if (!match) {
    throw Error("Incorrect Password");
  }
  return turf.turf_id;
};

module.exports = mongoose.model("Turf", turfSchema);
