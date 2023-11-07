const mongoose = require("mongoose")

const bookingSchema = new mongoose.Schema({
    name: {type: String},
    number: {type: String},
    sport: {type: String},
    date: {type: String},
    slot: {type: String},
    period: {type: [String]},
    payable: {
        discountType: {type: String},
        subTotal: {type: String},
        grandTotal: {type: String}
    }
})

module.exports = mongoose.model("booking", bookingSchema)