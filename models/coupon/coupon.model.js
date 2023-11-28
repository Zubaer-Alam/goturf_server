const mongoose = require("mongoose")

const couponSchema = mongoose.Schema({
    code: { type: String },
    type: { type: String },
    selectedTurf: { type: String },
    startDate: { type: String },
    endDate: { type: String },
    slot: { type: String },
    discountType: { type: String },
    discount: { type: String }
})

module.exports = mongoose.model("coupon", couponSchema)