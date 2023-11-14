const express = require("express");
const router = express.Router();

const {
  sendOtp,
  verifyOtp,

} = require("../controllers/otp.controller");

const { logout } = require("../util");

router.post("/sendOtp", sendOtp);
router.post("/verifyOtp", verifyOtp);


module.exports = router;