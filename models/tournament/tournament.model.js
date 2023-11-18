const mongoose = require("mongoose");

const tournamentSchema = mongoose.Schema({
    status: { type: String, default: "draft" },

    tournament_id: { type: String, required: true },
    name: { type: String, required: true },
    sports_type: { type: String, required: true },
    team_formation: { type: String, required: true },
    cover_photo: { type: String, required: true },

    organiser: {
        name: { type: String, required: true },
        number: { type: String, required: true }
    },
    venue: {
        name: { type: String, required: true },
        location: { type: String, required: true }
    },
    period: {
        start: { type: String, required: true },
        end: { type: String, required: true }
    },
    registration_amount: { type: String, required: true },
    prize_money: { type: String, required: true },
    deadline: { type: String, required: true },

    result: {
        first: { type: String },
        second: { type: String },
        third: { type: String }
    }
}, { timestamps: true });

module.exports = mongoose.model("Tournament", tournamentSchema);
