const express = require("express")
const router = express.Router()

const { createTournament } = require("../controllers/tournament.controller")

router.post("/createTournament", createTournament)

module.exports = router