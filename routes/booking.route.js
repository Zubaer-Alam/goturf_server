const express = require("express");
const router = express.Router();

const { getFormData, createBooking, bookedSlotList } = require("../controllers/booking.controller");

router.post("/createBooking", createBooking)
router.post("/bookedSlotList", bookedSlotList)
// router.post("/get", getBookings)
// router.post("/update", updateBooking)
// router.post("/delete", deleteBooking)
router.post("/getFormData", getFormData);

module.exports = router;
