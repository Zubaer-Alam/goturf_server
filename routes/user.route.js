const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    updateProfile,
    addPlayerRequest,
    getPlayerRequests,
    addMatchRequest,
    getMatchRequests,
} = require("../controllers/user.controller");

const {logout} = require("../util");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logout);

router.post("/updateProfile", updateProfile);

router.post("/addPlayerReq", addPlayerRequest);
router.post("/getPlayerReqs", getPlayerRequests);

router.post("/addMatchReq", addMatchRequest);
router.post("/getMatchReqs", getMatchRequests);


module.exports = router;
