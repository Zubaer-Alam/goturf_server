const express = require("express");
const router = express.Router();

const {
    getFormData,
    createBooking,
    bookedSlotList,
    getAllTurfBookingById,
    updateBookingPaidAmmount,
    deleteBooking
} = require("../controllers/booking.controller");

router.post("/createBooking", createBooking)
router.post("/updateBookingPaidAmmount", updateBookingPaidAmmount)
router.post("/bookedSlotList", bookedSlotList)
router.post("/getAllTurfBookingById", getAllTurfBookingById)
router.post("/deleteBooking", deleteBooking)
// router.post("/get", getBookings)
// router.post("/update", updateBooking)
// router.post("/delete", deleteBooking)
router.post("/getFormData", getFormData);

module.exports = router;