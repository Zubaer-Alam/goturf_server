const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    addPlayerRequest,
    addMatchReq
} = require("../controllers/user.controller");

const {logout} = require("../util");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logout);
router.post("/playerReq", addPlayerRequest);
router.post("/matchReq", addMatchReq);

module.exports = router;
