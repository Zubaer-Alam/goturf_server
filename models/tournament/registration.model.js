const mongoose = require("mongoose")

const registrationSchema = mongoose.Schema({
    status: { type: String, default: "unpaid" },

    team: {
        name: String,
        captain: String,
        members: [String]
    },
    contact_number: String,

    payment: {
        amount: String,
        ID: String,
    }
})

module.exports = mongoose.model("tournamentRegistration", registrationSchema);