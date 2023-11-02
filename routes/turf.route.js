const express = require("express");
const router = express.Router();

const {
  registerTurf,
  loginTurf,
  addBasic,
  getTurfData,
  addGround,
  addAccount,
  addTurfGallery,
  addFAQ,
  postAnnouncement,
  getAnnouncements,
} = require("../controllers/turf.controller");
const { logout } = require("../util");

router.post("/registerTurf", registerTurf);
router.post("/loginTurf", loginTurf);
router.post("/logoutTurf", logout);

router.post("/addBasicInfo", addBasic);
router.post("/getTurfData", getTurfData)
router.post("/addGround", addGround);
router.post("/addAccount", addAccount);
router.post("/addTurfGallery",addTurfGallery);
router.post("/addFAQ",addFAQ);

router.post("/announcement", postAnnouncement);
router.post("/getAnnouncements", getAnnouncements);

module.exports = router;
