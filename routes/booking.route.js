const express = require("express")
const router = express.Router()

const {getGrounds} = require("../controllers/booking.controller")

// router.post("/create", createBooking)
// router.post("/get", getBookings)
// router.post("/update", updateBooking)
// router.post("/delete", deleteBooking)
router.post("/getTurf", getGrounds)

module.exports = router;