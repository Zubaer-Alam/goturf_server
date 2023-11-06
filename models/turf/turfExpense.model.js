const mongoose = require("mongoose")

const turfExpenseSchema = new mongoose.Schema({
    turf_id:{type: String, required: true},
    date: {type: String, required: true},
    head: {type: String, required: true},
    description: {type: String, required: true},
    mode: {type: String, required: true},
    amount: {type: String, required: true}
})

module.exports = mongoose.model("turfExpense", turfExpenseSchema)