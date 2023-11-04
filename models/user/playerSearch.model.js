const mongoose = require("mongoose");

const playerSearchSchema = mongoose.Schema({
    // status: { type: Boolean },

    sport: {type: String},
    player_type: {type: String},
    player_qty: {type: String},
    ground_name: {type: String},
    ground_location: {type: String},

    match: [{date: {type: String}, times: {type: [String]}}],
    number: {type: String},
});


module.exports = mongoose.model("playerSearch", playerSearchSchema);
