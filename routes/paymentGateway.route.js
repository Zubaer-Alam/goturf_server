const express = require("express");
const { callback, refund, checkout } = require("../controllers/paymentGateway.controller");
const router = express.Router();

router.post("/bkash-checkout", checkout);
router.get("/bkash-callback", callback);
router.post("/bkash-refund", refund);

module.exports = router;