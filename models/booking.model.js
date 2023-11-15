const mongoose = require("mongoose")

const bookingSchema = new mongoose.Schema({
    name: { type: String },
    number: { type: String },
    sports_type: { type: String },
    date: { type: String },
    slot_type: { type: String },
    slot_period: { type: [String] },
    payable: {
        discountType: { type: String },
        subTotal: { type: String },
        grandTotal: { type: String }
    }
})


module.exports = mongoose.model("booking", bookingSchema)