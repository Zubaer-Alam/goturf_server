const booking = require("../models/booking.model")
const TurfProfile = require("../models/turf/turfProfile.model")

const getGrounds = async (req, res) => {
    try {
        const { turf_id } = req.body;
        const turfProfile = await TurfProfile.findOne({ turf_id });

        if (!turfProfile) {
            return res.status(404).json({ message: "Turf profile not found" });
        }
        const grounds = turfProfile.grounds;
        res.status(200).json({ grounds });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error });
    }
};

const createBooking = async(req ,res) => {

}

module.exports = { getGrounds };