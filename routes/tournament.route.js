const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth")

const {
    createTournament,
    getApprovedTournaments,
    getApprovedTournamentsById,
    getTournamentsByUserId,
    getTournamentInfoById,
    registerTeam,
    upsertMatch
} = require("../controllers/tournament.controller");

router.post("/createTournament", createTournament);
router.post("/getApprovedTournaments", getApprovedTournaments);
router.post("/getApprovedTournamentsById", getApprovedTournamentsById);
router.post("/getTournamentsByUserId", getTournamentsByUserId);
router.post("/getTournamentInfoById", getTournamentInfoById);
router.post("/registerTeam", registerTeam);
router.post("/upsertMatch", upsertMatch);

module.exports = router