const user = require("../models/user/user.model");
const adminUser = require("../models/user/adminUser.model");
const playerRequest = require("../models/user/playerRequest.model");
const matchRequest = require("../models/user/matchRequest.model");
const Turf = require("../models/turf/turfOwner.model");
const TurfProfile = require("../models/turf/turfProfile.model");
const Announcement = require("../models/turf/turfAnnouncement.model");
const turfExpense = require("../models/turf/turfExpense.model")
const { createToken, uploadFile } = require("../util");


const loginAdminUser = async (req, res) => {
    const { number, password } = req.body;
    try {
        const user_id = await adminUser.login(number, password);
        const token = await createToken(number);
        res
            .cookie("jwt", token)
            .status(200)
            .json({ user_id, token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const registerAdminUser = async (req, res) => {
    const { name, number, password } = req.body;
    try {
        const user_id = await adminUser.register(name, number, password);
        const token = createToken(number);
        res
            .cookie("jwt", token)
            .status(200)
            .json({ user_id, token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getAdminProfile = async (req, res) => {
    try {
        const { user_id } = req.body;
        const profile = await adminUser.findOne({ user_id }).select('-password');
        res.status(200).json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
}

const getMatchRequests = async (req, res) => {
    try {
        const matchRequests = await matchRequest.find();
        res.status(200).json(matchRequests);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

const getAdminUsers = async (req, res) => {
    try {
        const adminUsers = await adminUser.find();
        res.status(200).json(adminUsers);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

const getAllTurfProfiles = async (req, res) => {
    try {
        const profiles = await TurfProfile.find();
        res.status(200).json(profiles);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};
const getAllAnnouncements = async (req, res) => {
    try {
        const users = await Announcement.find();
        res.status(200).json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};
const getAllUsers = async (req, res) => {
    try {
        const users = await user.find();
        res.status(200).json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};
// const getAllTurfWallet = async (req, res) => {
//     try {
//         const users = await user.find();
//         res.status(200).json(users);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "Internal server error" });
//     }
// };


module.exports = {
    registerAdminUser,
    loginAdminUser,
    getAdminProfile,
    getMatchRequests,
    getAdminUsers,
    getAllTurfProfiles,
    getAllUsers
};