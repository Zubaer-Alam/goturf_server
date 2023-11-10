const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const validator = require("validator");

const turfSchema = new mongoose.Schema({
  turf_id: {
    type: String,
    required: true,
    unique: true,
  },
  
  cover_photo: {type: String},
  turf_logo: {type: String},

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
  },
});

//Static signup
turfSchema.statics.register = async function (regData) {
  let currentDate = new Date().toJSON().slice(0, 10);
  const turf_id = currentDate.replace(/-/g, '') + regData.contactNumber;;
  const number = regData.contactNumber;
  const existingTurf = await this.findOne({ number });

  if (existingTurf) {
    throw Error("Turf with this number already exists");
  }

  if (!validator.isMobilePhone(number, "bn-BD")) {
    throw Error("Invalid Number");
  }
  if (!validator.isStrongPassword(regData.password)) {
    throw Error("Weak Password");
  }
  if (existingTurf) {
    throw Error("Turf exists");
  }

  const salt = await bcrypt.genSalt(10);
  regData.password = await bcrypt.hash(regData.password, salt);

  await this.create({
    turf_id,
    registration_data: regData,
  });
  return turf_id;
};

// Static login
turfSchema.statics.login = async function (contactNumber, password) {
  console.log(contactNumber, password);
  const turf = await this.findOne({
    "registration_data.contactNumber": contactNumber,
  });
  console.log(turf);
  if (!turf) {
    throw Error("Incorrect Number");
  }
  const match = await bcrypt.compare(password, turf.registration_data.password);
  if (!match) {
    throw Error("Incorrect Password");
  }
  return turf.turf_id;
};

module.exports = mongoose.model("Turf", turfSchema);
