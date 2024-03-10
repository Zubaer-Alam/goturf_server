const mongoose = require("mongoose");

const tournamentSchema = mongoose.Schema({
    status: { type: String, default: "draft" },

    requester: {
        type: { type: String, required: true },
        id: { type: String, required: true },
        name: { type: String, required: true }
    },
    tournament_id: { type: String, required: true },
    name: { type: String, required: true, unique: true },
    sports_type: { type: String, required: true },
    description: { type: String, required: true },
    team_formation: { type: String, required: true },
    subs: { type: Number },

    cover_photo: { type: String },

    organiser: {
        name: { type: String, required: true },
        number: { type: String, required: true }
    },
    contact_person : [{
            name: { type: String, required: true },
            contact: { type: String, required: true },
            nid: { type: String},
        }],
    venue: [{
        name: { type: String, required: true },
        location: { type: String, required: true },
        link: { type: String },
    }],
    period: {
        start: { type: String, required: true },
        end: { type: String, required: true }
    },

    registration_amount: { type: String, required: true },

    prize_money: {
        total: { type: String, required: true },
        first: String,
        second: String,
        third: String,
    },

    result: {
        first: { type: String },
        second: { type: String },
        third: { type: String }
    },
    deadline: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Tournament", tournamentSchema);
