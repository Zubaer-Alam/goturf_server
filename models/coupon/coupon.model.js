const mongoose = require("mongoose")

const couponSchema = mongoose.Schema({
    code: { type: String },
    type: { type: String },
    selectedTurfs:{ type: [] },
    selectedGrounds:{ type: [] },
    startDate: { type: String },
    endDate: { type: String },
    slots: { type: []},
    discountType: { type: String },
    discount: { type: String }
})

module.exports = mongoose.model("coupon", couponSchema)