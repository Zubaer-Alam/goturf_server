const Turf = require("../models/turf/turfOwner.model");
const jwt = require("jsonwebtoken");

const createToken = (number) => {
  return jwt.sign({ number }, "appleisgoodforhealth", { expiresIn: "1d" });
};

const registerTurf = async (req, res) => {
  try {
    await Turf.register(req.body);
    const token = createToken(req.body.contactNumber);
    res.cookie("jwt", token);
    res.status(201).json({ message: "Turf registered successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

const loginTurf = async (req, res) => {
  const { contactNumber, password } = req.body;
  try {
    await Turf.login(contactNumber, password);
    const token = createToken(req.body.contactNumber);
    res.cookie("jwt", token);
    res.status(200).json({ message: "Logged In" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { registerTurf, loginTurf };
