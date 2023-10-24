const Turf = require("../models/turf/turfOwner.model");
const jwt = require("jsonwebtoken");

const createToken = (number) => {
  return jwt.sign({ number }, "appleisgoodforhealth", { expiresIn: "1d" });
};

const registerTurf = async (req, res) => {
  try {
    const turf_id = await Turf.register(req.body);
    const token = createToken(req.body.turf_id);
    res.cookie("jwt", token);
    res.status(201).json({ turf_id, message: "Turf registered successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

const loginTurf = async (req, res) => {
  const { contactNumber, password } = req.body;
  try {
    const turf_id = await Turf.login(contactNumber, password);
    const token = createToken(req.body.contactNumber);
    res.cookie("jwt", token);
    res.status(200).json({ turf_id, message: "Logged In" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const insertTurfSettings = (req, res) => {};

module.exports = { registerTurf, loginTurf };
