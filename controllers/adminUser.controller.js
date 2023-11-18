const user = require("../models/user/user.model");
const adminUser = require("../models/user/adminUser.model");
const playerRequest = require("../models/user/playerRequest.model");
const matchRequest = require("../models/user/matchRequest.model");
const Turf = require("../models/turf/turfOwner.model");
const TurfProfile = require("../models/turf/turfProfile.model");
const Announcement = require("../models/turf/turfAnnouncement.model");
const turfExpense = require("../models/turf/turfExpense.model")
const { createToken, uploadFile } = require("../util");
const draftTurfProfileModel = require("../models/turf/draftTurfProfile.model");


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

const getAllTurfProfiles2 = async (req, res) => {

    const { page, perPage, data_view } = req.body;
    const pageNumber = parseInt(page) || 1;
    const itemsPerPage = parseInt(perPage) || 9999999;

    try {
        const totalTurfs = await Turf.countDocuments();
        const totalPages = Math.ceil(totalTurfs / itemsPerPage);

        if (data_view === "all") {
            const TurfProfiles = await Turf.aggregate([
                {
                    $lookup: {
                        from: "draftturfprofiles",
                        localField: "turf_id",
                        foreignField: "turf_id",
                        as: "turfProfileData"
                    }
                },
                {
                    $unwind: "$turfProfileData"
                }
            ])
                .sort({ createdAt: -1 })
                .skip((pageNumber - 1) * itemsPerPage)
                .limit(itemsPerPage);

            res.status(200).json({ TurfProfiles: TurfProfiles, totalPages, currentPage: pageNumber });
        } else {
            const TurfProfiles = await Turf.aggregate([
                {
                    $lookup: {
                        from: "draftturfprofiles",
                        localField: "turf_id",
                        foreignField: "turf_id",
                        as: "turfProfileData"
                    }
                },
                {
                    $unwind: "$turfProfileData"
                },
                {
                    $project: {
                        // local collection (from)
                        "registration_data": 1,
                        // "status": 1,
                        // foreign collection (to)
                        "turf_id": "$turfProfileData.turf_id",
                        "basic": "$turfProfileData.basic",
                        "status": "$turfProfileData.status",
                        // "contactNumber": "$turfProfileData.registration_data.contactNumber",
                        // "division": "$turfProfileData.registration_data.division",
                        // "district": "$turfProfileData.registration_data.district",
                        // "address": "$turfProfileData.registration_data.address",
                    }
                }
            ])
                .sort({ createdAt: -1 })
                .skip((pageNumber - 1) * itemsPerPage)
                .limit(itemsPerPage);

            res.status(200).json({ TurfProfiles: TurfProfiles, totalPages, currentPage: pageNumber });
        }


    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "An error occurred while fetching announcements" });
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

const getTurfInfoById = async (req, res) => {
    try {
        const { turf_id } = req.body;
        const profile = await draftTurfProfileModel.findOne({ turf_id });
        res.status(200).json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
}

const updateTurfStatusById = async (req, res) => {
    try {
        const { turf_id, data } = req.body;
        const updatedTurf = await TurfProfile.findOneAndUpdate(
            { turf_id },
            { $set: JSON.parse(data) },

            { upsert: false, new: true }
        );

        const updateddraftTurf = await draftTurfProfileModel.findOneAndUpdate(
            { turf_id },
            { status: 'approved' },

            { upsert: true, new: true }
        );

        res.status(200).json({ message: "Turf profile updated successfully", });
    } catch (error) {
        res.status(500).json({ error: "Internal server error", msg: error });
    }
};


const getAllAnnouncements = async (req, res) => {
    try {
        const announcements = await Announcement.find();
        res.status(200).json(announcements);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

const getAnnouncementInfoById = async (req, res) => {
    try {
        const { id } = req.body;
        const profile = await Announcement.findOne({ _id: id });
        res.status(200).json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
}

const updateAnnStatusById = async (req, res) => {
    try {
        const { _id, status } = req.body;
        const updatedAnnouncement = await Announcement.findByIdAndUpdate(
            { _id },
            { status },
            { upsert: false, new: true }
        );
        res.status(200).json({ message: "Annoucement status updated successfully", status: updatedAnnouncement.status });
    } catch (error) {
        res.status(500).json({ error: "Internal server error", msg: error });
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


const getUserInfoById = async (req, res) => {
    try {
        const { turf_id } = req.body;
        const profile = await user.findOne({ turf_id });
        res.status(200).json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
}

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
    getAllTurfProfiles2,
    getTurfInfoById,
    updateTurfStatusById,
    getAllAnnouncements,
    getAnnouncementInfoById,
    updateAnnStatusById,
    getAllUsers,
    getUserInfoById
};