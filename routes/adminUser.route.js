const express = require("express");
const router = express.Router();

const {
    registerAdminUser,
    loginAdminUser,
    getAdminProfile,
    getMatchRequests,
    getAdminUsers,
    getAllTurfProfiles,
    getAllTurfProfiles2,
    getTurfInfoById,
    updateTurfStatusById,
    getAllAnnouncements,
    getAnnouncementInfoById,
    updateAnnStatusById,
    getAllUsers,
    getUserInfoById
} = require("../controllers/adminUser.controller");

const { logout } = require("../util");

// app.use("/adminUsers", adminUserRoutes);

router.post("/register", registerAdminUser);
router.post("/login", loginAdminUser);
router.post("/logout", logout);
router.post("/getAdminUsers", getAdminUsers);
router.post("/getAllTurfProfiles", getAllTurfProfiles);
router.post("/getAllTurfProfiles2", getAllTurfProfiles2);
router.post("/getTurfInfoById", getTurfInfoById);
router.post("/updateTurfStatusById", updateTurfStatusById);

router.post("/getAllAnnouncements", getAllAnnouncements);
router.post("/getAnnouncementInfoById", getAnnouncementInfoById);
router.post("/updateAnnStatusById", updateAnnStatusById);

router.post("/getAllUsers", getAllUsers);
router.post("/getUserInfoById", getUserInfoById);

router.post("/checkAuth", getAdminProfile);
router.post("/getMatchReqs", getMatchRequests);

module.exports = router;
