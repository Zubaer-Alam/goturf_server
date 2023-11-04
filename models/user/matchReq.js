const mongoose = require("mongoose")

const matchReqSchema = mongoose.Schema({
    sportsType: {type: String},
    players: {type:String},
    venueName: {type: String},
    venueLocation: {type: String},
    playerNumber: {type: String},
})

module.exports = mongoose.model("matchReq", matchReqSchema)