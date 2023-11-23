const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth")

const {
    registerUser,
    loginUser,
    deleteUser,
    getProfile,
    updateProfile,
    updateProfilePhoto,
    updatePassword,
    addPlayerRequest,
    updatePlayerRequest,
    getPlayerRequests,
    getPlayerRequestsById,
    addMatchRequest,
    updateMatchRequest,
    getMatchRequests,
    getMatchRequestsById, 
    deleteMatchRequest, 
    deletePlayerRequest, 
    checkUser
} = require("../controllers/user.controller");

const { logout } = require("../util");

router.post("/checkUser", checkUser);
router.post("/register", registerUser);
router.post("/deleteUser", deleteUser);
router.post("/login", loginUser);
router.post("/logout", logout);

router.post("/getProfile", getProfile);
router.post("/updateProfile", updateProfile);
router.post("/updateProfilePhoto", updateProfilePhoto);
router.post("/updatePassword", updatePassword);

router.post("/addPlayerReq", addPlayerRequest);
router.post("/updatePlayerReq", updatePlayerRequest);
router.post("/getPlayerReqs", getPlayerRequests);
router.post("/getPlayerReqsById", getPlayerRequestsById);
router.post("/deletePlayerReq", deletePlayerRequest);

router.post("/addMatchReq", addMatchRequest);
router.post("/updateMatchReq", updateMatchRequest);
router.post("/getMatchReqs", getMatchRequests);
router.post("/getMatchReqsById", getMatchRequestsById);
router.post("/deleteMatchReq", deleteMatchRequest);


module.exports = router;
