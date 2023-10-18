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

module.exports = { registerTurf };
