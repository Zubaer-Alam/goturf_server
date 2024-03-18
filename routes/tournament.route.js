const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth")

const {
    createTournament,
    updateTournament,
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
    createMatch, updateMatch, getMatches, getGroupStageTeams, createGroupStageTeam, getRegisteredTournamentsByUserId, getTournamentAccountsByID
} = require("../controllers/tournament.controller");

router.post("/createTournament", createTournament);
router.post("/updateTournament", updateTournament);
router.post("/getTournamentAccountsByID", getTournamentAccountsByID);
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
router.post("/getRegisteredTournamentsByUserId", getRegisteredTournamentsByUserId);
router.post("/upsertMatch", createMatch);
router.post("/updateMatch", updateMatch);
router.post("/getMatches", getMatches);
router.post("/createGroupStageTeam", createGroupStageTeam);
router.post("/getGroupStageTeams", getGroupStageTeams);


module.exports = router