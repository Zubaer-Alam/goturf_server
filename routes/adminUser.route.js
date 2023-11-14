const express = require("express");
const router = express.Router();

const {
    registerAdminUser,
    loginAdminUser,
    getAdminProfile,
    getMatchRequests,
    getAdminUsers,
    getAllTurfProfiles,
    getAllUsers,
} = require("../controllers/adminUser.controller");

const { logout } = require("../util");

// app.use("/adminUsers", adminUserRoutes);

router.post("/register", registerAdminUser);
router.post("/login", loginAdminUser);
router.post("/logout", logout);
router.post("/getAdminUsers", getAdminUsers);
router.post("/getAllTurfProfiles", getAllTurfProfiles);
router.post("/getAllUsers", getAllUsers);

router.post("/checkAuth", getAdminProfile);
router.post("/getMatchReqs", getMatchRequests);

module.exports = router;
