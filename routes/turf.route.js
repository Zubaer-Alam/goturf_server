const express = require("express");
const router = express.Router();

const {
  registerTurf,
  loginTurf,
  saveSettings,
} = require("../controllers/turf.controller");

const { handleImageUpload } = require("../controllers/imageUpload.controller");

router.post("/registerTurf", registerTurf);
router.post("/loginTurf", loginTurf);
router.post("/profileSettings", saveSettings);
router.post("/imageUpload", handleImageUpload);

module.exports = router;
