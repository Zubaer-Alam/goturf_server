const express = require("express");
const router = express.Router();

const { registerTurf } = require("../controllers/turf.controller");

router.post("/register", registerTurf);

module.exports = router;
