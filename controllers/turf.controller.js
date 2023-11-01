const Turf = require("../models/turf/turfOwner.model");
const TurfProfile = require("../models/turf/turfProfile.model");
const Announcement = require("../models/turf/turfAnnouncement.model");
const { createToken, uploadFile } = require("../util");

const registerTurf = async (req, res) => {
  try {
    const turf_id = await Turf.register(req.body);
    const token = createToken(turf_id);
    res
      .cookie("jwt", token)
      .status(200)
      .json({ turf_id, message: "Turf registered successfully" });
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
    res
      .cookie("jwt", token)
      .status(200)
      .json({ turf_id, message: "Logged In" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const addBasic = async (req, res) => {
  try {
    const { turf_id, basic } = req.body;
    const { location, aboutTurf, ownerName, facilities } = JSON.parse(basic);

    const ownerNIDFilename = await uploadFile(req.files.imagesNID, "image");
    const licenseFilename = await uploadFile(req.files.imagesLicence, "image");

    const updateObject = {
      status: "draft",
      "basic.location": location,
      "basic.about": aboutTurf,
      "basic.owner_name": ownerName,
      "basic.owner_nid": ownerNIDFilename,
      "basic.license": licenseFilename,
      "basic.facilities": facilities,
    };

    const result = await TurfProfile.findOneAndUpdate(
      { turf_id },
      updateObject,
      { upsert: true, new: true }
    );

    res.json({
      message: "Basic info saved successfully",
      updatedTurfProfile: result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const addGround = async (req, res) => {
  try {
    const { turf_id, grounds } = req.body;
    const groundsdata = JSON.parse(grounds)
    // const filenames = [];

    // const filename = await uploadFile(image, "image");

    const result = await TurfProfile.findOneAndUpdate(
      { turf_id },
      {
        grounds: groundsdata,
      },
      { upsert: true, new: true }
    );

    res.json({
      message: "Ground data added successfully",
      updatedTurfProfile: result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error });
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
  addBasic,
  addGround,
  announcement,
};
