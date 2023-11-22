const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
    turf_id: { type: String, required: true },
    user_id: { type: String, requried: true },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: true
    },
    comment: {
        type: String,
        maxlength: 250
    },
},
    { timestamps: true });

module.exports = mongoose.model('Review', ReviewSchema);
