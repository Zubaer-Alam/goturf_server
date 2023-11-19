const mongoose = require("mongoose");

const registrationSchema = mongoose.Schema({
    status: { type: String, default: "unpaid" },

    team: {
        name: { type: String, unique: true },
        captain: String,
        members: {
            main: [String],
            sub: [String],
        }
    },

    contact_number: { type: String, unique: true },

    payment: {
        amount: String,
        ID: String,
    }
});

module.exports = mongoose.model("tournamentRegistration", registrationSchema);
