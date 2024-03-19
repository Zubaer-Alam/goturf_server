const Tournament = require("../models/tournament/tournament.model");
const Registration = require("../models/tournament/registration.model");
const Match = require("../models/tournament/match.model");

const validator = require("validator");
const { uploadFile } = require("../util");
const groupStageTeamModel = require("../models/tournament/groupStageTeam.model");
const tournamentWaletModel = require("../models/admin/tournamentWalet.model");

const createTournament = async (req, res) => {
    const { requestTournament, user_id, turf_id } = req.body;
    const {
        requester_name,
        name,
        sports_type,
        description,
        team_formation,
        subs,
        registration_amount,
        prize_money_total,
        prize_money_first,
        prize_money_second,
        prize_money_third,
        start_date,
        end_date,
        organiser_name,
        organiser_contact,
        contact_person,
        venue,
        deadline
    } = JSON.parse(requestTournament);

    const requester_type = user_id ? "User" : turf_id ? "Turf" : "";
    const id = user_id || turf_id || "";

    try {
        const cover_photo = await uploadFile(req.files.image, "image");

        const duplicate = await Tournament.findOne({ name })
        if (duplicate)
            return res.status(403).json({ message: "Tournament with this name already exists" })

        if (!validator.isMobilePhone(organiser_contact, "bn-BD"))
            return res.status(422).json({ message: "Invalid Number" })

        const currentDateISO = new Date().toISOString().slice(0, 10);
        const dates = [start_date, end_date, deadline];
        if (dates.some(date => new Date(date) < new Date(currentDateISO)))
            return res.status(422).json({ message: "Invalid Date" })

        let currentDate = new Date().toJSON().slice(0, 10);
        const tournament_id = currentDate.replace(/-/g, '') + organiser_contact;

        const newTournament = new Tournament({
            tournament_id,
            requester: {
                type: requester_type,
                id,
                name: requester_name
            },
            name,
            sports_type,
            description,
            team_formation,
            subs,
            cover_photo,
            organiser: {
                name: organiser_name,
                number: organiser_contact
            },
            contact_person,
            venue,
            period: {
                start: start_date,
                end: end_date
            },
            registration_amount,
            prize_money: {
                total: prize_money_total,
                first: prize_money_first,
                second: prize_money_second,
                third: prize_money_third,
            },
            deadline
        });

        await newTournament.save();
        return res.status(200).json({ message: "Tournament created successfully", tournament: newTournament });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

const updateTournament = async (req, res) => {
    const { tournament_id, requestTournament, user_id, turf_id } = req.body;
    const {
        requester_name,
        name,
        sports_type,
        description,
        team_formation,
        subs,
        registration_amount,
        prize_money_total,
        prize_money_first,
        prize_money_second,
        prize_money_third,
        start_date,
        end_date,
        organiser_name,
        organiser_contact,
        contact_person,
        venue,
        deadline
    } = JSON.parse(requestTournament);
  
    try {
        const tournament = await Tournament.findOne({ tournament_id });
        if (!tournament) {
            return res.json({ok:false, message: "Tournament not found" });
        }
        let cover_photo = ""
        if (req.files && req.files.image !== undefined) {
            cover_photo = await uploadFile(req.files.image, "image");
        }
        else{
            cover_photo = req.body.image 
        }
        const updatedFields = {
            requester: {
                type: user_id ? "User" : turf_id ? "Turf" : "",
                id: user_id || turf_id || "",
                name: requester_name
            },
            name,
            sports_type,
            description,
            team_formation,
            subs,
            cover_photo,
            organiser: {
                name: organiser_name,
                number: organiser_contact
            },
            contact_person,
            venue,
            period: {
                start: start_date,
                end: end_date
            },
            registration_amount,
            prize_money: {
                total: prize_money_total,
                first: prize_money_first,
                second: prize_money_second,
                third: prize_money_third,
            },
            deadline
        };
  
        const updatedTournament = await Tournament.findOneAndUpdate({ tournament_id }, updatedFields, { new: true });
  
        return res.status(200).json({ok:false, message: "Tournament updated successfully", tournament: updatedTournament });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
  };

const getTournamentAccountsByID = async (req, res) => {
    const { tournament_id } = req.body;
  

    try {
                const totalEarnings = await Registration.aggregate([
            {
                $match: { tournament_id, status: "paid" }
            },
            {
                $lookup: {
                    from: "tournaments",
                    localField: "tournament_id",
                    foreignField: "tournament_id",
                    as: "tournament"
                }
            },
            {   
                $unwind: "$tournament"
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: { $toDouble: "$tournament.registration_amount" }  }
                }
            }   
        ]);

        const total = totalEarnings.length > 0 ? totalEarnings[0].total : 0;

        const paymentReceived =  await tournamentWaletModel.aggregate([
            {
                $match: { tournament_id }
            },
           {
            $group: {
                _id: null,
                total: { $sum: { $toDouble: "$paidAmount" } }
            }
           }
        ]);

        const paymentReceivedAmount = paymentReceived.length > 0 ? paymentReceived[0].total : 0;
       
        res.status(200).json({ totalEarnings : total,paymentReceived: paymentReceivedAmount });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
   
};

const approveTournament = async (req, res) => {
    try {
        const { _id } = req.body;
        await Tournament.findByIdAndUpdate(
            { _id },
            { status: "approved" }
        );
        res.status(200).json({ message: "Tournament status updated successfully" });
    } catch (error) {
        res.status(500).json({ error: "Internal server error", msg: error });
    }
};

const getAllTournaments = async (req, res) => {
    try {
        const tournaments = await Tournament.find()
        res.status(200).json(tournaments)
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" })
    }
}

const getTournamentById = async (req, res) => {
    const { tournament_id } = req.body
    try {
        const tournament = await Tournament.findOne({ tournament_id });
        res.status(200).json(tournament);
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" })
    }
}

const getApprovedTournaments = async (req, res) => {
    try {
        const { limit } = req.body;

        const pipeline = [];

        pipeline.push({
            $match: { "status": "approved" }
        });

        pipeline.push({
            $sort: { createdAt: -1 }
        });

        if (limit) {
            pipeline.push({
                $limit: parseInt(limit)
            });
        }

        const tournaments = await Tournament.aggregate(pipeline);

        res.status(200).json(tournaments);
    } catch (error) {
        res.status(500).json({ error: "Server Error" });
    }
}

const getApprovedTournamentsByDeadline = async (req, res) => {
    try {
        const today = new Date();
        const threeDaysAhead = new Date(today);
        threeDaysAhead.setDate(today.getDate() + 3);

        const tournaments = await Tournament.find({
            status: "approved",
            deadline: {
                $gte: today.toISOString().slice(0, 10),
                $lte: threeDaysAhead.toISOString().slice(0, 10),
            },
        });

        res.status(200).json(tournaments);
    } catch (error) {
        res.status(500).json({ error: "Server Error" });
    }
};

const getApprovedTournamentsById = async (req, res) => {
    const { tournament_id } = req.body
    try {
        const tournament = await Tournament.findOne({ tournament_id, status: "approved" });
        res.status(200).json(tournament);
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" })
    }
}

const getTournamentCount = async (req, res) => {
    try {
        const count = await Tournament.countDocuments({})
        res.status(200).json({ count })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" })
    }
}

const getTournamentsByUserId = async (req, res) => {
    const { user_id, turf_id } = req.body;

    const requester_type = user_id ? "User" : turf_id ? "Turf" : "";
    const id = user_id || turf_id || "";

    if (!requester_type || !id) return res.status(401).json({ message: "ID Missing" })

    try {
        const tournaments = await Tournament.find({
            "requester.type": requester_type,
            "requester.id": id
        });
        res.status(200).json({ tournaments });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getTournamentInfoById = async (req, res) => {
    try {
        const { tournament_id } = req.body;
        const tournament = await Tournament.findOne({ tournament_id });

        if (!tournament) return res.status(404).json({ error: 'Tournament not found' });
        res.status(200).json(tournament);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch tournament', message: error.message });
    }
};

const registerTeam = async (req, res) => {
    const { tournament_id, user_id, name, team_location, team_captain, members_main, members_subs, contact_number } = req.body;


    try {
        // const tournament = await Tournament.findOne({ tournament_id });
        // if (!tournament) return res.status(404).json({ error: 'Tournament not found' });

        const exists = await Registration.findOne({ tournament_id, user_id })
        if (exists) return res.status(200).json({ ok: false, message: "Team Registered Already" })

        // const teamFormation = tournament.team_formation;
        // const [teamSize] = teamFormation.split('v');

        // if (members_main.length > parseInt(teamSize))
        //     return res.status(400).json({ error: `Invalid number of team members. Expected ${teamSize} members.` });
        const team_logo = await uploadFile(req.files.team_logo, "image")

        const newRegistration = new Registration({
            tournament_id,
            user_id,
            team: {
                logo: team_logo,
                name,
                location: team_location,
                captain: team_captain,
                members: {
                    main: members_main,
                    subs: members_subs
                }
            },
            contact_number,
        });

    const result =  await newRegistration.save();
        return res.status(200).json({
             ok: true, 
             message: 'Team registered successfully',
             orderID: result._id,
             });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

const getRegisteredTeamsByTournamentId = async (req, res) => {
    const { tournament_id } = req.body
    try {
        const teams = await Registration.find({ 
            tournament_id ,
            status: "paid"
         })
        res.status(200).json({ teams })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" })
    }
}

const getRegisteredTournamentsByUserId = async (req, res) => {
    const { user_id } = req.body;

    try {
        const tournaments = await Registration.aggregate([
            {   
                $match: { user_id }
            },
            {   
                $lookup: {
                    from: "tournaments",
                    localField: "tournament_id",
                    foreignField: "tournament_id",
                    as: "tournament",
                    
                }
            },
            {
                $unwind: "$tournament"
            },
            { $project: { 
                "tournament.name": 1,
                "tournament.tournament_id": 1,
                "tournament.registration_amount": 1,
                "status" : 1,
                "tournament_id" : 1,
                "user_id" : 1,
                "team" : 1,
                "contact_number" : 1,
            }}
        ]);
        res.status(200).json({ tournaments });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const createMatch = async (req, res) => {
    const {
        tournament_id,
        team_left,
        team_right,
        segment,
        date,
        time,
        venue
    } = req.body;

    try {
        const insert = {
            tournament_id,
            segment,
            date,
            time,
            venue,
            team: {
                left: team_left,
                right: team_right
            },
            score: {
                left: "N/A",
                right: "N/A"
            },
        };

        const newMatch = await Match.create(insert);

        return res.status(201).json({ message: 'Match added successfully', match: newMatch });
    } catch (error) {
        return res.status(500).json({ error: 'Failed to add match', message: error.message });
    }
};

const updateMatch = async (req, res) => {
    const { tournament_id, match_id, score_left, score_right } = req.body
    try {
        await Match.findOneAndUpdate(
            { tournament_id, 
            _id: match_id
            },
            {   
                score: {
                    left: score_left,
                    right: score_right
                }
            },
            { upsert: false })
        res.status(200).json({ message: "Match updated successfully" })
    } catch (error) {
        res.status(500).json({ message: "Error occured while updating match", error: error.message })
    }
}

const getMatches = async (req, res) => {
    const { tournament_id } = req.body
    try {
        const matches = await Match.aggregate([
            {
                $match: { tournament_id }
            },
            {
                $lookup: {
                    from: "tournamentregistrations",
                    let: {
                        leftTeamId: { $toObjectId: "$team.left" },
                        rightTeamId: { $toObjectId: "$team.right" }
                    },
                    pipeline: [
                        {
                            $match: {
                                $expr: {
                                    $or: [
                                        { $eq: ["$_id", "$$leftTeamId"] },
                                        { $eq: ["$_id", "$$rightTeamId"] }
                                    ]
                                }
                            }
                        },
                        { $project: { _id: 0, team: "$$ROOT" } }
                    ],
                    as: "teamData"
                }
            },
            {
                $addFields: {
                    teamData: {
                        $map: {
                            input: "$teamData",
                            as: "team",
                            in: "$$team.team"
                        }
                    }
                }
            },
            { $project: { "teamData._id": 0 } },
            {
                $addFields: {
                    "team.left_logo": { $arrayElemAt: ["$teamData.team.logo", 0] },
                    "team.left_name": { $arrayElemAt: ["$teamData.team.name", 0] },
                    "team.right_logo": { $arrayElemAt: ["$teamData.team.logo", 1] },
                    "team.right_name": { $arrayElemAt: ["$teamData.team.name", 1] }
                }
            },
            { $unset: ["teamData", "team.left", "team.right"] },
        ])
        if (!matches) return res.status(401).json({ message: "No matches for this tournament" })
        res.status(200).json({ matches })
    } catch (error) {
        res.status(500).json({ message: "Error occured while fetching matches", error: error.message })
    }
}

const createGroupStageTeam = async (req, res) => {
    const { tournament_id, groupName, teamID, teamName } = req.body;
    try {
        // const exists = await groupStageTeamModel.findOne({ tournament_id, teamID });
        // if (exists) return res.status(200).json({ok:false, message: "Team already exists in the group", exists });
       
        await groupStageTeamModel.updateOne(        
            { tournament_id, teamID },
            { $set: { groupName, teamName } },
            { upsert: true }
        );

        res.status(200).json({ok:true, message: "Group stage team added successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const getGroupStageTeams = async (req, res) => {
    const { tournament_id } = req.body;
    try {
        const teams = await groupStageTeamModel.find({ tournament_id });
        res.status(200).json({ teams });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}



module.exports = {
    createTournament,
    updateTournament,
    getTournamentAccountsByID,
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
    getRegisteredTournamentsByUserId,
    createMatch, updateMatch, getMatches,
    createGroupStageTeam, getGroupStageTeams
};