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
    deleteCoupon,
    getAllTurfCount,
    getAllApproveTurfCount,
    getPendingAnnouncementCount,
    getBookingCount,
    getLastAddedTurfs,
    getLastBookings,
    getAllBookingHistory,
    getAllCouponsByTurfidAndSlots,
    getBookingsFlaggedForDeletion,
    deleteBooking,
    getAllDeletedBookingHistory,
    getLoginRequest,
    updateLoginRequest,
    getDuePaidAmount,
    submitTurfWalletData,
    getWalletHistoryData,
    deleteWalletHistoryData,
    getAllDuePaidAmount,
    getTotalRefundedData,
    submitTournamentWalletData,
    deleteTournamentWalletHistoryData,
    getTournamentWalletHistoryData,
    updateTournamentStatus,
    getAllApprovedTournament,
    getAllTournaments
} = require("../controllers/admin.controller");

const { logout } = require("../util");

router.post("/register", registerAdminUser);
router.post("/login", loginAdminUser);
router.post("/logout", logout);
router.post("/getAdminUsers", getAdminUsers);
router.post("/getLoginRequest", getLoginRequest);
router.post("/updateLoginRequest", updateLoginRequest);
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
router.post("/getAllCouponsByTurfidAndSlots", getAllCouponsByTurfidAndSlots);
router.post("/deleteCoupon", deleteCoupon);

router.post("/getAllTurfCount", getAllTurfCount);
router.post("/getAllApproveTurfCount", getAllApproveTurfCount);
router.post("/getPendingAnnouncementCount", getPendingAnnouncementCount);
router.post("/getBookingCount", getBookingCount);

router.post("/getLastAddedTurfs", getLastAddedTurfs);
router.post("/getLastBookings", getLastBookings);

router.post("/getAllBookingHistory", getAllBookingHistory);
router.post("/getAllDeletedBookingHistory", getAllDeletedBookingHistory);
router.post("/getBookingsFlaggedForDeletion", getBookingsFlaggedForDeletion);
router.post("/deleteBooking", deleteBooking);
router.post("/getDuePaidAmount", getDuePaidAmount);
router.post("/getAllDuePaidAmount", getAllDuePaidAmount);
router.post("/submitTurfWalletData", submitTurfWalletData);
router.post("/getWalletHistoryData", getWalletHistoryData);
router.post("/deleteWalletHistoryData", deleteWalletHistoryData);
router.post("/getTotalRefundedData", getTotalRefundedData);


router.post("/getAllApprovedTournament", getAllApprovedTournament);
router.post("/getAllTournaments", getAllTournaments);
router.post("/submitTournamentWalletData", submitTournamentWalletData);
router.post("/getTournamentWalletHistoryData", getTournamentWalletHistoryData);
router.post("/deleteTournamentWalletHistoryData", deleteTournamentWalletHistoryData);
router.post("/updateTournamentStatus", updateTournamentStatus);

module.exports = router;
