const mongoose = require("mongoose");

const turfProfileSchema = new mongoose.Schema({
    turf_id: { type: String, required: true, unique: true },

    status: { type: String, default: "draft" },
    disableBookingDate: {
        startDate: { type: String, default: "" },
        endDate: { type: String, default: "" }
    },

    isFeatured: { type: Boolean, default: false },

    basic: {
        about: { type: String },
        // location: {type: String},
        mapLink: { type: String },
        owner_name: { type: String },
        owner_nid: { type: String },
        license: { type: String },
        facilities: { type: [String] },
    },

    grounds: [
        {
            sportsType: { type: String },
            groundName: { type: String },
            groundHeight: { type: String },
            groundWidth: { type: String },
            groundDes: { type: String },
            groundIMG: { type: [String] },
            slot3Availability: { type: Boolean },
            slot3Discount: { type: String },

            groundConfig: {
                AdvanceDayPrice: { type: String },
                AdvanceNightPrice: { type: String },
                AdvanceEveningPrice: { type: String },

                DayPrice: { type: String },
                NightPrice: { type: String },
                EveningPrice: { type: String },

                Night: [{ startTime: { type: String }, endTime: { type: String } }],
                Day: [{ startTime: { type: String }, endTime: { type: String } }],
                Evening: [{ startTime: { type: String }, endTime: { type: String } }],
            },
        },
    ],

    // turf_gallery: {
    //     type: [String],
    //     validate: {
    //         validator: (array) => array.length <= 4,
    //         message: "Max 4 images",
    //     },
    // },

    accounts: {
        bank: {
            name: { type: String },
            branch: { type: String },
            account_number: { type: String },
        },
        bkash: {
            isPersonal: { type: Boolean },
            number: { type: String },
        },
        nagad: {
            isPersonal: { type: Boolean },
            number: { type: String },
        },
    },
    faq: [String],
});

module.exports = mongoose.model("turfProfile", turfProfileSchema);
