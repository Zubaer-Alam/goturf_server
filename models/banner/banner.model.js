const mongoose = require("mongoose")

const bannerSchema = mongoose.Schema({
    title: { type: String },
    img: { type: String },
})

module.exports = mongoose.model("banner", bannerSchema)