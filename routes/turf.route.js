const express = require("express");
const router = express.Router();

const {
  registerTurf,
  loginTurf,
  saveSettings,
  announcement
} = require("../controllers/turf.controller");

const { handleImageUpload } = require("../controllers/imageUpload.controller");

router.post("/registerTurf", registerTurf);
router.post("/loginTurf", loginTurf);
router.post("/profileSettings", saveSettings);
router.post("/imageUpload", handleImageUpload);
router.post("/announcement",announcement);

module.exports = router;
