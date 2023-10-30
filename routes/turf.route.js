const express = require("express");
const router = express.Router();

const {
  registerTurf,
  loginTurf,
  addBasicInfo,
  announcement,
} = require("../controllers/turf.controller");

const { logout } = require("../util");

const { handleImageUpload } = require("../controllers/imageUpload.controller");

router.post("/registerTurf", registerTurf);
router.post("/loginTurf", loginTurf);
router.post("/logoutTurf", logout);
router.post("/addBasicInfo", addBasicInfo);
router.post("/announcement", announcement);

module.exports = router;
