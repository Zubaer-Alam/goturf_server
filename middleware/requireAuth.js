const jwt = require("jsonwebtoken");
const Turf = require("../models/turf/turfOwner.model");

const requireAuth = async (req, res, next) => {
  const token = req.cookie.jwt;
  try {
    const { turf_id } = jwt.verify(token, "appleisgoodforhealth");
    
    next();
  } catch (error) {
    console.log(error);
  }
};
