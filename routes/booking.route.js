const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth")

const {
    getFormData,
    createBooking,
    bookedSlotList,
    getAllTurfBookingById,
    updateBookingPaidAmmount,
    deleteBooking,
    getDeletedBookingsByUserId,
    getDeletedBookingsByTurfId,
    getBookingsByTurfId,
    daily, monthly,
    bookingCount,
    getBookingsByUserId,
    bookingCountByTurfId,
    requestBookingDeletion,
    updateBookingPayment,
    monthlyIncome,
    getYearlyAmount,
} = require("../controllers/booking.controller");

router.post("/createBooking", createBooking)
router.post("/updateBookingPayment", updateBookingPayment)
router.post("/updateBookingPaidAmmount", updateBookingPaidAmmount)
router.post("/bookedSlotList", bookedSlotList)
router.post("/getAllTurfBookingById", getAllTurfBookingById)
router.post("/deleteBooking", deleteBooking)
router.post("/getFormData", getFormData);

router.post("/getBookingsByTurfId", getBookingsByTurfId);
router.post("/getBookingsByUserId", getBookingsByUserId);
router.post("/getDeletedBookingsByTurfId", getDeletedBookingsByTurfId);
router.post("/getDeletedBookingsByUserId", getDeletedBookingsByUserId);

router.post("/requestBookingDeletion", requestBookingDeletion);
router.post("/daily", daily);
router.post("/monthly", monthly);
router.post("/monthlyIncome", monthlyIncome);
router.post("/getYearlyAmount", getYearlyAmount);
router.post("/bookingCount", bookingCount);
router.post("/bookingCountByTurfId", bookingCountByTurfId);

module.exports = router;