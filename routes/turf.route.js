const express = require("express");
const router = express.Router();

const {
  registerTurf,
  loginTurf,
  addBasic,
  addGround,
  announcement,
} = require("../controllers/turf.controller");
const { logout } = require("../util");

router.post("/registerTurf", registerTurf);
router.post("/loginTurf", loginTurf);
router.post("/logoutTurf", logout);
router.post("/addBasicInfo", addBasic);
router.post("/addGround",addGround);
router.post("/announcement", announcement);

module.exports = router;
