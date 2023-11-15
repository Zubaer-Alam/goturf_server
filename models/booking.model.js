const mongoose = require("mongoose")

const bookingSchema = new mongoose.Schema({
    turf_id: { type: String },
    customerName: { type: String },
    customerMobile: { type: String },
    groundId: { type: String },
    sportsType: { type: String },
    bookingDate: { type: String },
    slotType: { type: String },
    slotPrice: { type: String },
    slotID: { type: [String] },
    payable: {
        discountType: { type: String },
        discountAmount: { type: String },
        subTotal: { type: String },
        grandTotal: { type: String }
    }
})


module.exports = mongoose.model("booking", bookingSchema)