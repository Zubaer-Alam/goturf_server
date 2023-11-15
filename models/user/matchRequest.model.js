const mongoose = require("mongoose")

const matchReqSchema = mongoose.Schema({
    user_id:{type:String},
    sportsType: {type: String},
    teamName: {type: String},
    format: {type: String},
    venueName: {type: String},
    venueLocation: {type: String},
    dateTimes: [{date: {type: String}, time: {type: String}}],
    paymentType: {type: String},
    number: {type: String},
})

module.exports = mongoose.model("matchReq", matchReqSchema)