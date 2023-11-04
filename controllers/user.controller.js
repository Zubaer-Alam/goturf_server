const User = require("../models/user/user.model");
const playerRequest = require("../models/user/playerRequest.model");
const matchRequest = require("../models//user/matchRequest.model")
const {createToken} = require("../util");

const loginUser = async (req, res) => {
    const {number, password} = req.body;
    try {
        const user = await User.login(number, password);
        console.log(user)
        const token = await createToken(number);
        res
            .status(200)
            .cookie("jwt", token)
            .json({name: user.name, number, token});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

const registerUser = async (req, res) => {
    const {name, number, password} = req.body;
    try {
        await User.register(name, number, password);
        const token = createToken(number);
        res.status(200).cookie("jwt", token).json({name, number, token});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

const updateProfile = async (req, res) => {
    try {
        const { name, address, DOB, number } = req.body;

        const updatedUser = await User.findOneAndUpdate(
            { number },
            { name, address, DOB },
            { upsert: true, new: true }
        );
        res.status(200).json({ message: "User profile updated successfully", data: updatedUser });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

const addPlayerRequest = async (req, res) => {
    try {
        const {number} = req.body;

        const userExists = await User.findOne({number});
        if (!userExists) {
            return res.status(404).json({error: "user not found"})
        }

        const request = new playerRequest(req.body);
        await request.save();

        res.status(200).json({message: "Data inserted successfully"});
    } catch (error) {
        res.status(500).json({error: "Internal server error", error});
    }
};

const getPlayerRequests = async (req, res) => {
    try {
        const {sportsType, playerType} = req.body;
        const filter = {};

        sportsType && (filter.sportsType = sportsType);
        playerType && (filter['players.type'] = playerType);

        const requests = await playerRequest.find(filter);
        res.status(200).json(requests);
    } catch (error) {
        res.status(500).json({error: "Internal server error"});
    }
};

const addMatchRequest = async (req, res) => {
    try {
        const {number} = req.body;
        const userExists = User.findOne({number})
        if (!userExists) {
            return res.status(404).json({error: "user not found"})
        }
        const newMatchRequest = new matchRequest(req.body);
        await newMatchRequest.save();
        res.status(201).json({message: "Match request added successfully"});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Internal server error"});
    }
};

const getMatchRequests = async (req, res) => {
    try {
        const matchRequests = await matchRequest.find();
        res.status(200).json(matchRequests);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Internal server error"});
    }
};

module.exports = {
    loginUser,
    registerUser,
    updateProfile,
    addPlayerRequest,
    getPlayerRequests,
    addMatchRequest,
    getMatchRequests,
};