const mongoose = require("mongoose");


const tournamentWaletSchema = new mongoose.Schema({
    tournament_id: { type: String },
    tournamentName: { type: String },
    contact: { type: String },
    paidAmount: { type: String },
    dueAmount: { type: String },
    trxId: { type: String },
    reference: { type: String },
    paymentMethod: { type: String },
    paymentDate: { type: String },
},

);


module.exports = mongoose.model("tournamentWalet", tournamentWaletSchema)