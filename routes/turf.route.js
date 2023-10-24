const express = require("express");
const router = express.Router();

const { registerTurf, loginTurf } = require("../controllers/turf.controller");

router.post("/registerTurf", registerTurf);
router.post("/loginTurf", loginTurf);
router.post("/turfSettings")

module.exports = router;
