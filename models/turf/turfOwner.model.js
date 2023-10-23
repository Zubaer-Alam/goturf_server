const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const turfSchema = new mongoose.Schema({
  turf_id: {
    type: String,
    required: true,
    unique: true,
  },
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
    district: {
      type: String,
      required: true,
    },
    city: {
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
  console.log(currentDate);
  const turf_id = currentDate + regData.contactNumber;
  const number = regData.contactNumber;
  const existingTurf = await this.findOne({ number });

  if (existingTurf) {
    throw Error("Turf exists");
  }
  const salt = await bcrypt.genSalt(10);

  regData.password = await bcrypt.hash(regData.password, salt);

  const turf = await this.create({
    turf_id,
    registration_data: regData,
  });
  console.log(turf);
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
  return turf;
};

module.exports = mongoose.model("Turf", turfSchema);
