const mongoose = require("mongoose");

const playerRequestSchema = mongoose.Schema({
    user_id: { type: String },
    sportsType: { type: String },
    players: [
        {
            type: { type: String },
            qty: { type: Number }
        }
    ],
    groundName: { type: String },
    groundLocation: { type: String },
    dateTimes: [
        {
            date: { type: String },
            times: [{ type: String }]
        }
    ],
    paymentType: { type: String },
    number: { type: String }
});

module.exports = mongoose.model("PlayerRequest", playerRequestSchema);
