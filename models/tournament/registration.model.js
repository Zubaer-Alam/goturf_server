const mongoose = require("mongoose");

const registrationSchema = mongoose.Schema({
    status: { type: String, default: "unpaid" },
    tournament_id: { type: String, unique: true },
    user_id: { type: String },
    team: {
        name: { type: String, unique: true },
        logo: String,
        location: String,
        captain: String,
        members: {
            main: [String],
            subs: [String],
        }
    },

    contact_number: { type: String, unique: true },

    payment: {
        amount: String,
        ID: String,
    }
});

module.exports = mongoose.model("tournamentRegistration", registrationSchema);
