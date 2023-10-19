const express = require("express");
const Turf = require("../models/turf/turfOwner.model");

const registerTurf = async (req, res) => {
  try {
    const turf_id = Math.random() * 1000;
    await Turf.register(turf_id, req.body);
    res.status(201).json({ message: "Turf registered successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error registering TurfUser" });
  }
};

const loginTurf = async (req, res) => {
  const { contactNumber, password } = req.body;
  console.log(req.body)
  try {
    const turf = await Turf.login(contactNumber, password);
    res.status(200).json(turf);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { registerTurf, loginTurf };
