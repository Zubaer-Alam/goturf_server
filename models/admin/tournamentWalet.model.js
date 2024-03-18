const mongoose = require("mongoose");


const tournamentWaletSchema = new mongoose.Schema({
    turf_id: { type: String },
    turfName: { type: String },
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