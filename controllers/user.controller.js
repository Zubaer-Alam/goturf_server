const User = require("../models/user/user.model");
const playerRequest = require("../models/user/playerRequest.model");
const matchRequest = require("../models//user/matchRequest.model");
const { createToken, uploadFile } = require("../util");


const loginUser = async (req, res) => {
    const { number, password } = req.body;
    try {
        const user_id = await User.login(number, password);
        const token = await createToken(number);

        res
            .status(200)
            .json({ user_id, token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const registerUser = async (req, res) => {
    const { name, number, password } = req.body;
    try {
        const user_id = await User.register(name, number, password);
        const token = createToken(number);
        res
            .status(200)
            .json({ user_id, token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const checkUser = async (req, res) => {
    const { number } = req.body;
    try {
        const user = await User.findOne({ number });

        if (user) {
            res.status(200).json({ exists: true });
        } else {
            res.status(200).json({ exists: false });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const deleteUser = async (req, res) => {
    const { user_id } = req.body
    try {
        await User.findOneAndDelete({ user_id })
        res.status(200).json({ message: "User deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" })
    }
}

const getProfile = async (req, res) => {
    try {
        const { user_id } = req.body;
        const profile = await User.findOne({ user_id }).select('-password');
        res.status(200).json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
}

const updateProfile = async (req, res) => {
    try {

        const { user_id, name, email, address, DOB } = req.body;


        const updatedUser = await User.findOneAndUpdate(
            { user_id },
            { name, email, address, DOB },
            { upsert: true, new: true }
        );
        res.status(200).json({ message: "User profile updated successfully", updatedUser });
    } catch (error) {
        res.status(500).json({ error: "Internal server error", msg: error });
    }
};

const updateProfilePhoto = async (req, res) => {
    try {
        const { user_id } = req.body;

        const imageName = await uploadFile(req.files.image, "image");
        await User.findOneAndUpdate(
            { user_id },
            { profileImage: imageName },
            { upsert: true }
        );
        res.status(200).json({
            message: "Profile Photo Saved!"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error", msg: error });
    }
}

const updatePassword = async (req, res) => {
    const { user_id, oldPassword, newPassword } = req.body;

    try {
        const response = await User.changePassword(user_id, oldPassword, newPassword);
        res.status(200).json({ response });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: error.message });
    }
};

const addPlayerRequest = async (req, res) => {
    try {
        const { user_id } = req.body;

        const userExists = await User.findOne({ user_id });
        if (!userExists) {
            return res.status(404).json({ error: "User not found" });
        }
        const request = new playerRequest(req.body);
        await request.save();
        res.status(200).json({ message: "Data upserted successfully", request });
    } catch (error) {
        res.status(500).json({ error: "Internal server error", error });
    }
};

const deletePlayerRequest = async (req, res) => {
    try {
        const { _id } = req.body;
        await playerRequest.findByIdAndDelete({ _id });
        res.status(200).json({ message: "Player Request Deleted" })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" })
    }
}

const updatePlayerRequest = async (req, res) => {
    try {
        const { _id } = req.body
        await playerRequest.findByIdAndUpdate(
            { _id },
            { $set: req.body },
            { upsert: true, new: false }
        );
        res.status(200).json({ message: "Player Request Updated" })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error })
    }
}

const getPlayerRequests = async (req, res) => {
    try {
        const { sportsType, playerType } = req.body;
        const filter = {};

        sportsType && (filter.sportsType = sportsType);
        playerType && (filter['players.type'] = playerType);

        const requests = await playerRequest.find(filter).sort({createdAt: -1});
        res.status(200).json(requests);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

const getPlayerRequestsById = async (req, res) => {
    try {
        const { user_id } = req.body;
        const requests = await playerRequest.find({ user_id })
        res.status(200).json({ requests })
    } catch {
        res.status(500).json({ error: "Internal server error" })
    }
};

const addMatchRequest = async (req, res) => {
    try {
        const { user_id } = req.body;

        const userExists = await User.findOne({ user_id });
        if (!userExists) {
            return res.status(404).json({ error: "User not found" });
        }
        const request = new matchRequest(req.body);
        await request.save();
        res.status(200).json({ message: "Data added successfully", request });
    } catch (error) {
        res.status(500).json({ error: "Internal server error", error });
    }
};

const deleteMatchRequest = async (req, res) => {
    try {
        const { _id } = req.body;
        await matchRequest.findByIdAndDelete({ _id });
        res.status(200).json({ message: "Match Request Deleted" })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" })
    }
}

const updateMatchRequest = async (req, res) => {
    try {
        const { _id } = req.body
        await matchRequest.findByIdAndUpdate(
            { _id },
            { $set: req.body },
            { upsert: true }
        );
        res.status(200).json({ message: "Match Request Updated" })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" })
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

const getMatchRequestsById = async (req, res) => {
    try {
        const { user_id } = req.body;
        const requests = await matchRequest.find({ user_id })
        res.status(200).json({ requests })
    } catch {
        res.status(500).json({ error: "Internal server error" })
    }
}

module.exports = {
    registerUser,
    checkUser,
    loginUser,
    deleteUser,
    getProfile,
    updateProfile,
    updateProfilePhoto,
    updatePassword,
    addPlayerRequest,
    deletePlayerRequest,
    updatePlayerRequest,
    getPlayerRequests,
    getPlayerRequestsById,
    addMatchRequest,
    deleteMatchRequest,
    updateMatchRequest,
    getMatchRequests,
    getMatchRequestsById
};