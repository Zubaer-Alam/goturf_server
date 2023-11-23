const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth")

const {
    createTournament,
    approveTournament,
    getAllTournaments,
    getTournamentById,
    getApprovedTournaments,
    getApprovedTournamentsById,
    getApprovedTournamentsByDeadline,
    getTournamentCount,
    getTournamentsByUserId,
    getTournamentInfoById,
    registerTeam,
    getRegisteredTeamsByTournamentId,
    upsertMatch
} = require("../controllers/tournament.controller");

router.post("/createTournament", createTournament);
router.post("/approveTournament", approveTournament);
router.post("/getAllTournaments", getAllTournaments);
router.post("/getTournamentById", getTournamentById);
router.post("/getApprovedTournaments", getApprovedTournaments);
router.post("/getApprovedTournamentsById", getApprovedTournamentsById);
router.post("/getApprovedTournamentsByDeadline", getApprovedTournamentsByDeadline);
router.post("/getTournamentCount", getTournamentCount);
router.post("/getTournamentsByUserId", getTournamentsByUserId);
router.post("/getTournamentInfoById", getTournamentInfoById);
router.post("/registerTeam", registerTeam);
router.post("/getRegisteredTeamsByTournamentId", getRegisteredTeamsByTournamentId);
router.post("/upsertMatch", upsertMatch);

module.exports = router