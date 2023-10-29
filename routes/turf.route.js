const express = require("express");
const router = express.Router();

const {
  registerTurf,
  loginTurf,
  saveSettings,
  announcement,
} = require("../controllers/turf.controller");

const { logout } = require("../util");

const { handleImageUpload } = require("../controllers/imageUpload.controller");

router.post("/registerTurf", registerTurf);
router.post("/loginTurf", loginTurf);
router.post("/logoutTurf", logout);
router.post("/profileSettings", saveSettings);
router.post("/announcement", announcement);

module.exports = router;
