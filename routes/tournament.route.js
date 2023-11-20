const express = require("express");
const router = express.Router();

const {
    createTournament,
    getApprovedTournaments,
    getApprovedTournamentsById,
    getTournamentsByUserId,
    getTournamentInfoById,
    upsertMatch
} = require("../controllers/tournament.controller");

router.post("/createTournament", createTournament);
router.post("/getApprovedTournaments", getApprovedTournaments);
router.post("/getApprovedTournamentsById", getApprovedTournamentsById);
router.post("/getTournamentsByUserId", getTournamentsByUserId);
router.post("/getTournamentInfoById", getTournamentInfoById);
router.post("/upsertMatch", upsertMatch);

module.exports = router