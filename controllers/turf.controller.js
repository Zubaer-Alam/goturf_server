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
    
    console.log(token);
    res.status(201).json({ message: "Turf registered successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error registering TurfUser", error });
  }
};

const loginTurf = async (req, res) => {
  const { contactNumber, password } = req.body;
  console.log(req.body);
  try {
    const turf = await Turf.login(contactNumber, password);
    res.status(200).json(turf);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { registerTurf, loginTurf };
