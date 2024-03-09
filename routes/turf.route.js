const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth")

const {
  registerTurf, updateTurfToken,loginTurf,
  addCoverPhoto, addTurfLogo,
  getApprovedTurfs, getApprovedTurfCount, getFeaturedTurfs, featureTurf,
  getTurfById, getAllTurfs, getAllTurfsCount, getTurfInfo, getTurfData,
  addReview, getTurfReviewsById, getTurfRatingById,
  addBasic, addGround, addAccount, addFAQ,
  postAnnouncement, deleteAnnouncement, updateAnnouncement, getAnnouncementsById, getApprovedAnnouncements,
  addTurfExpense, deleteTurfExpense, updateTurfExpense, getTurfExpenses, dailyExpense, monthlyExpense,
  getTurfAllInformationById, getApprovedAnnouncementsById, getLastDraftStatus,
  checkAuth, getNearByTurfs, checkTurfUser, changePassword, updateContactNumber, dailyExpenseByTurf, toggleBooking, deleteTurf, getTurfWalletData, getRecieveWalletAmount, getDiscountedTurfs
} = require("../controllers/turf.controller");

const { logout } = require("../util");

router.post("/registerTurf", registerTurf);
router.post("/updateTurfToken", updateTurfToken);
router.post("/loginTurf", loginTurf);
router.post("/checkAuth", checkAuth);
router.post("/checkTurfUser", checkTurfUser);
router.post("/updateContactNumber", updateContactNumber);
router.post("/changePassword", changePassword);

router.post("/logoutTurf", logout);
router.post("/deleteTurf", deleteTurf);

router.post("/addCoverPhoto", addCoverPhoto);
router.post("/addTurfLogo", addTurfLogo);

router.post("/addReview", addReview)
router.post("/getTurfReviewsById", getTurfReviewsById)
router.post("/getTurfRatingById", getTurfRatingById)

router.post("/getTurfById", getTurfById);
router.post("/getTurfAllInformationById", getTurfAllInformationById);
router.post("/getAllTurfs", getAllTurfs);
router.post("/getAllTurfsCount", getAllTurfsCount);

router.post("/getApprovedTurfs", getApprovedTurfs);
router.post("/getApprovedTurfsCount", getApprovedTurfCount);
router.post("/getNearByTurfs", getNearByTurfs);
router.post("/getFeaturedTurfs", getFeaturedTurfs);
router.post("/featureTurf", featureTurf);
router.post("/getTurfInfo", getTurfInfo);
router.post("/addBasicInfo", addBasic);
router.post("/getTurfData", getTurfData);
router.post("/getLastDraftStatus", getLastDraftStatus);
router.post("/addGround", addGround);
router.post("/addAccount", addAccount);
router.post("/addFAQ", addFAQ);
router.post("/toggleBooking", toggleBooking);

router.post("/announcement", postAnnouncement);
router.post("/deleteAnnouncement", deleteAnnouncement);
router.post("/updateAnnouncement", updateAnnouncement);
router.post("/getAnnouncementsById", getAnnouncementsById);
router.post("/getApprovedAnnouncementsById", getApprovedAnnouncementsById);
router.post("/getApprovedAnnouncements", getApprovedAnnouncements);

router.post("/addTurfExpense", addTurfExpense);
router.post("/deleteTurfExpense", deleteTurfExpense);
router.post("/updateTurfExpense", updateTurfExpense);
router.post("/getTurfExpenses", getTurfExpenses);
router.post("/dailyExpense", dailyExpense);
router.post("/dailyExpenseByTurf", dailyExpenseByTurf);
router.post("/monthlyExpense", monthlyExpense);

router.post("/getTurfWalletData", getTurfWalletData);
router.post("/getRecieveWalletAmount", getRecieveWalletAmount);
router.post("/getDiscountedTurfs", getDiscountedTurfs);



module.exports = router;
