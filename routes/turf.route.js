const express = require("express");
const router = express.Router();

const {
  registerTurf,
  loginTurf,
  addCoverPhoto,
    addTurfLogo,
  addBasic,
  getTurfData,
  addGround,
  addAccount,
  addTurfGallery,
  addFAQ,
  postAnnouncement,
  deleteAnnouncement,
  updateAnnouncement,
  getAnnouncements,
  addTurfExpense,
  deleteTurfExpense,
  updateTurfExpense,
  getTurfExpenses
} = require("../controllers/turf.controller");

const { logout } = require("../util");

router.post("/registerTurf", registerTurf);
router.post("/loginTurf", loginTurf);
router.post("/logoutTurf", logout);

router.post("/addCoverPhoto", addCoverPhoto);
router.post("/addTurfLogo", addTurfLogo);

router.post("/addBasicInfo", addBasic);
router.post("/getTurfData", getTurfData);
router.post("/addGround", addGround);
router.post("/addAccount", addAccount);
router.post("/addTurfGallery",addTurfGallery);
router.post("/addFAQ",addFAQ);

router.post("/announcement", postAnnouncement);
router.post("/deleteAnnouncement", deleteAnnouncement);
router.post("/updateAnnouncement", updateAnnouncement);
router.post("/getAnnouncements", getAnnouncements);

router.post("/addTurfExpense", addTurfExpense);
router.post("/deleteTurfExpense",deleteTurfExpense);
router.post("/updateTurfExpense", updateTurfExpense);
router.post("/getTurfExpenses", getTurfExpenses);

module.exports = router;
