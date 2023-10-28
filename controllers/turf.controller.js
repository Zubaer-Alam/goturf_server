const Turf = require("../models/turf/turfOwner.model");
const TurfProfile = require("../models/turf/turfProfile.model");
const Announcement = require("../models/turf/turfAnnouncement.model");
const jwt = require("jsonwebtoken");

const createToken = (id) => {
  return jwt.sign({ id }, "appleisgoodforhealth", { expiresIn: "1d" });
};

const registerTurf = async (req, res) => {
  try {
    const turf_id = await Turf.register(req.body);
    const token = createToken(turf_id);

    console.log(token);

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
    const token = createToken(turf_id);
    
    res.cookie("jwt", token);
    res.status(200).json({ turf_id, message: "Logged In" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const logoutTurf = (req, res) => {
  res.clearCookie("jwt");
  res.status(200);
  res.end();
};

const saveSettings = async (req, res) => {
  try {
    const { turf_id, basic_info } = req.body;

    let turfProfile = await TurfProfile.findOne({ turf_id });

    if (!turfProfile) {
      turfProfile = new TurfProfile({
        turf_id,
        status: "draft",
        basic_info,
        config,
        turf_gallery,
        accounts,
        faq,
      });
    } else {
      // If it exists, update the basic_info and set the status to 'draft'
      turfProfile.basic_info = basic_info;
      turfProfile.status = "draft";
    }

    await turfProfile.save();

    res.json({ message: "Basic info saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const announcement = async (req, res) => {
  try {
    const { announcement_id, turf_id, text, image } = req.body;

    const newAnnouncement = new Announcement({
      announcement_id,
      turf_id,
      text,
      image,
    });

    await newAnnouncement.save();

    res.status(201).json({ message: "Announcement created successfully" });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "An error occurred while creating the announcement" });
  }
};

module.exports = {
  registerTurf,
  loginTurf,
  saveSettings,
  announcement,
  logoutTurf,
};
