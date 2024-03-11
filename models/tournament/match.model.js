const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
    tournament_id: { type: String, required: true },

    segment: { type: String },
    date: { type: String, required: true },
    time: { type: String, required: true },
    venue: { type: String, required: true },
    team: {
        left: { type: String, required: true },
        right: { type: String, required: true }
    },
    score: { left: String, right: String },
});

matchSchema.index({ tournament_id: 1, date: 1, time: 1, venue: 1 }, { unique: true });

module.exports = mongoose.model('Match', matchSchema);
