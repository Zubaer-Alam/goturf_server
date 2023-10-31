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

const addBasicInfo = async (req, res) => {
  try {
    const { turf_id, basic } = req.body;
    const basicInfo = JSON.parse(basic);

    const ownerNIDFilename = await uploadFile(req.files.imagesNID, "image");
    const licenseFilename = await uploadFile(req.files.imagesLicence, "image");

    const basicInfoData = {
      location: basicInfo.location,
      about: basicInfo.aboutTurf,
      owner_name: basicInfo.ownerName,
      owner_nid: ownerNIDFilename,
      license: licenseFilename,
      facilities: basicInfo.facilities,
    };

    let turfProfile = await TurfProfile.findOne({ turf_id });

    if (!turfProfile) {
      turfProfile = new TurfProfile({
        turf_id,
        status: "draft",
        basic: basicInfoData,
      });
    } else {
      turfProfile.basic = basicInfoData;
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
  addBasicInfo,
  announcement,
};
