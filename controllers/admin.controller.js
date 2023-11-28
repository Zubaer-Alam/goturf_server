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
const bannerModel = require("../models/banner/banner.model");
const couponModel = require("../models/coupon/coupon.model");
const mongoose = require("mongoose")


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
        res.status(500).json({ error: "An error occurred while fetching announcements" });
    }
};

const getAllTurfProfiles = async (req, res) => {
    try {
        const profiles = await TurfProfile.find();
        res.status(200).json(profiles);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

const getTurfInfoById = async (req, res) => {
    try {
        const { turf_id } = req.body;
        const profile = await draftTurfProfileModel.findOne({ turf_id });
        res.status(200).json(profile);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}

const updateTurfStatusById = async (req, res) => {
    try {
        const { turf_id, data } = req.body;
        await TurfProfile.findOneAndUpdate(
            { turf_id },
            { $set: JSON.parse(data) },
            { upsert: true }
        );

        await draftTurfProfileModel.findOneAndUpdate(
            { turf_id },
            { status: 'approved' },
            { upsert: true }
        );

        res.status(200).json({ message: "Turf profile updated successfully", });
    } catch (error) {
        res.status(500).json({ error: "Internal server error", msg: error });
    }
};

const getAllAnnouncements = async (req, res) => {
    try {
        const Announcements = await Announcement.aggregate([
            {
                $lookup: {
                    from: "turves",
                    localField: "turf_id",
                    foreignField: "turf_id",
                    as: "turvesData"
                }
            },
            {
                $unwind: "$turvesData"
            },
            {
                $project: {

                    // local collection (from)

                    "turf_id": 1,
                    "status": 1,
                    "text": 1,
                    "image": 1,
                    "createdAt": 1,
                    "updatedAt": 1,

                    // foreign collection (to)

                    "turfName": "$turvesData.registration_data.turfName",

                    // "contactNumber": "$turfProfileData.registration_data.contactNumber",
                    // "division": "$turfProfileData.registration_data.division",
                    // "district": "$turfProfileData.registration_data.district",
                    // "address": "$turfProfileData.registration_data.address",
                }
            }
        ])


        res.status(200).json({ Announcements: Announcements });

    } catch (error) {
        res.status(500).json({ error: "An error occurred while fetching announcements" });
    }
};

const getAnnouncementInfoById = async (req, res) => {
    try {
        const { id } = req.body;
        const announcementInfo = await Announcement.aggregate([
            {
                $match: {
                    _id: new mongoose.Types.ObjectId(id)
                }
            },
            {
                $lookup: {
                    from: "turves",
                    localField: "turf_id",
                    foreignField: "turf_id",
                    as: "turvesData"
                }
            },
            {
                $unwind: "$turvesData"
            },
            {
                $project: {
                    "turf_id": 1,
                    "status": 1,
                    "text": 1,
                    "image": 1,
                    "createdAt": 1,
                    "updatedAt": 1,
                    "turfName": "$turvesData.registration_data.turfName",
                }
            }
        ]);

        if (announcementInfo.length === 0) {
            return res.status(404).json({ error: "Announcement not found for the given ID" });
        }

        res.status(200).json({ AnnouncementInfo: announcementInfo[0] });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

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
        res.status(500).json({ error: "Internal server error" });
    }
};

const getUserInfoById = async (req, res) => {
    try {
        const { turf_id } = req.body;
        const profile = await user.findOne({ turf_id });
        res.status(200).json(profile);
    } catch (error) {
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

const addBanner = async (req, res) => {
    try {
        const { title, img } = req.body;

        const imageName = await uploadFile(req.files.img, "image");

        const result = await bannerModel.findOneAndUpdate(
            { title: title },
            { img: imageName, },
            { upsert: true }
        );
        res.json({
            message: "Banner added successfully",
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error });
    }
};

const getAllBanners = async (req, res) => {
    try {
        const banners = await bannerModel.find();
        res.status(200).json(banners);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};


const deleteBanner = async (req, res) => {
    try {
        const { bannerId } = req.body;

        const result = await bannerModel.deleteOne({ _id: bannerId });
        if (result.deletedCount === 1) {
            res.status(200).json({
                ok: true,
                message: "Banner deleted successfully",
            });
        } else {
            res.status(404).json({
                ok: false,
                message: "Banner not found",
            });
        }
    } catch (error) {
        console.error("Error deleting banner:", error);
        res.status(500).json({
            message: "Error deleting banner",
            error: error.message,
        });
    }

}


const addCoupon = async (req, res) => {
    try {
        const { code, type, selectedTurf, startDate, endDate, slot, discountType, discount } = req.body;

        const result = await couponModel.create(
            { code: code, type: type, selectedTurf: selectedTurf, startDate: startDate, endDate: endDate, slot: slot, discountType: discountType, discount: discount },
        );
        res.json({
            message: result,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error });
    }
};

const getAllCoupons = async (req, res) => {
    try {
        const coupons = await couponModel.find();
        res.status(200).json(coupons);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};


const deleteCoupon = async (req, res) => {
    try {
        const { couponId } = req.body;

        const result = await couponModel.deleteOne({ _id: couponId });
        if (result.deletedCount === 1) {
            res.status(200).json({
                ok: true,
                message: "Coupon deleted successfully",
            });
        } else {
            res.status(404).json({
                ok: false,
                message: "Coupon not found",
            });
        }
    } catch (error) {
        console.error("Error deleting Coupon:", error);
        res.status(500).json({
            message: "Error deleting Coupon",
            error: error.message,
        });
    }

}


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
    getUserInfoById,
    addBanner,
    getAllBanners,
    deleteBanner,
    addCoupon,
    getAllCoupons,
    deleteCoupon

};