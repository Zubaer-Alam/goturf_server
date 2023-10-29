const express = require("express");
const router = express.Router();

const { registerUser, loginUser } = require("../controllers/user.controller");
const { logout } = require("../util");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logoutTurf", logout);

module.exports = router;
