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
    getUserInfoById,
    addBanner,
    getAllBanners,
    deleteBanner,
    addCoupon,
    getAllCoupons,
    deleteCoupon
} = require("../controllers/admin.controller");

const { logout } = require("../util");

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

router.post("/addBanner", addBanner);
router.post("/getAllBanners", getAllBanners);
router.post("/deleteBanner", deleteBanner);

router.post("/addCoupon", addCoupon);
router.post("/getAllCoupons", getAllCoupons);
router.post("/deleteCoupon", deleteCoupon);

module.exports = router;
