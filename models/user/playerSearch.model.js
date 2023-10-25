const mongoose = require("mongoose");

const playerSearchSchema = mongoose.Schema({
  status: { type: Boolean },

  sport: { type: String },
  player: { type: { type: String }, qty: { type: String } },
  ground: { type: String },

  match: [{ date: { type: String }, times: { type: [String] } }],
  contact_number: { type: String },
});

module.exports = mongoose.model("playerSearch", playerSearchSchema);
