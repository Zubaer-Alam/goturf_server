const express = require("express")
const router = express.Router()

const {
    createTournament,
    getApprovedTournaments,
    getApprovedTournamentsById,
    getTournamentsByUserId
} = require("../controllers/tournament.controller");

router.post("/createTournament", createTournament);
router.post("/getApprovedTournaments", getApprovedTournaments);
router.post("/getApprovedTournamentsById", getApprovedTournamentsById);
router.post("/getTournamentsByUserId", getTournamentsByUserId);

module.exports = router