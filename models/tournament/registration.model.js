const mongoose = require("mongoose");

const registrationSchema = mongoose.Schema({
    status: { type: String, default: "unpaid" },
    tournament_id: String,
    user_id: { type: String},
    team: {
        name: { type: String},
        logo: String,
        location: String,
        captain: String,
        members: {
            main: [String],
            subs: [String],
        }
    },

    contact_number: { type: String },

    payment: {
        amount: String,
        ID: String,
    }
});
registrationSchema.index({ tournament_id: 1, user_id: 1, "team.name": 1 }, { unique: true });

module.exports = mongoose.model("tournamentRegistration", registrationSchema);
