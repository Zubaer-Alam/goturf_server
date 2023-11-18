const Tournament = require("../models/tournament/tournament.model");
const { uploadFile } = require("../util");

const createTournament = async (req, res) => {
    const {
        name,
        sports_type,
        team_formation,
        registration_amount,
        prize_money,
        start_date, end_date,
        organiser_name, organiser_contact,
        venue_name, venue_location,
        deadline
    } = req.body;

    let currentDate = new Date().toJSON().slice(0, 10);
    const tournament_id = currentDate.replace(/-/g, '') + organiser_contact;

    try {
        const cover_photo = await uploadFile(req.files.image, "image");

        const newTournament = new Tournament({
            tournament_id,
            name,
            sports_type,
            team_formation,
            cover_photo,
            organiser: {
                name: organiser_name,
                number: organiser_contact
            },
            venue: {
                name: venue_name,
                location: venue_location
            },
            period: {
                start: start_date,
                end: end_date
            },
            registration_amount,
            prize_money,
            deadline
        });

        await newTournament.save();

        res.status(200).json({ message: "Tournament created successfully", tournament: newTournament });
    } catch (error) {
        res.status(500).json({ error: "Internal server error", message: error.message });
    }
};

module.exports = { createTournament };
