const express = require("express");
const router = express.Router();

const {
  registerTurf,
  loginTurf,
  addCoverPhoto,
  addTurfLogo,
  getApprovedTurfs,
  addBasic,
  getTurfInfo,
  getTurfData,
  addGround,
  addAccount,
  addTurfGallery,
  addFAQ,
  postAnnouncement,
  deleteAnnouncement,
  updateAnnouncement,
  getAnnouncementsById,
  addTurfExpense,
  deleteTurfExpense,
  updateTurfExpense,
  getTurfExpenses,
  getApprovedAnnouncements
} = require("../controllers/turf.controller");

const { logout } = require("../util");

router.post("/registerTurf", registerTurf);
router.post("/loginTurf", loginTurf);
router.post("/logoutTurf", logout);

router.post("/addCoverPhoto", addCoverPhoto);
router.post("/addTurfLogo", addTurfLogo);

router.post("/getApprovedTurfs", getApprovedTurfs);
router.post("/getTurfInfo", getTurfInfo);
router.post("/addBasicInfo", addBasic);
router.post("/getTurfData", getTurfData);
router.post("/addGround", addGround);
router.post("/addAccount", addAccount);
router.post("/addTurfGallery",addTurfGallery);
router.post("/addFAQ",addFAQ);

router.post("/announcement", postAnnouncement);
router.post("/deleteAnnouncement", deleteAnnouncement);
router.post("/updateAnnouncement", updateAnnouncement);
router.post("/getAnnouncementsById", getAnnouncementsById);
router.post("/getApprovedAnnouncements", getApprovedAnnouncements);

router.post("/addTurfExpense", addTurfExpense);
router.post("/deleteTurfExpense",deleteTurfExpense);
router.post("/updateTurfExpense", updateTurfExpense);
router.post("/getTurfExpenses", getTurfExpenses);

module.exports = router;
