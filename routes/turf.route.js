const express = require("express");
const router = express.Router();

const {
  registerTurf,
  loginTurf,
  announcement,
} = require("../controllers/turf.controller");
const { logout } = require("../util");

router.post("/registerTurf", registerTurf);
router.post("/loginTurf", loginTurf);
router.post("/logoutTurf", logout);
router.post("/announcement", announcement);

module.exports = router;
