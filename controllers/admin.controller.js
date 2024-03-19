const user = require("../models/user/user.model");
const adminUser = require("../models/user/adminUser.model");
const booking = require("../models/booking.model");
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
const mongoose = require("mongoose");
const transactionHistoryModel = require("../models/transaction/transactionHistory.model");
const { refundTransaction } = require("bkash-payment");
const turfWalet = require("../models/admin/turfWalet.model");
const turfWaletModel = require("../models/admin/turfWalet.model");
const tournamentModel = require("../models/tournament/tournament.model");
const tournamentWaletModel = require("../models/admin/tournamentWalet.model");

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
        const matchRequests = await matchRequest.find().sort({ createdAt: -1 });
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
                        "grounds": "$turfProfileData.grounds",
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

const getLoginRequest = async (req, res) => {
    try {
        const profiles = await Turf.find();
        res.status(200).json(profiles);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

const updateLoginRequest = async (req, res) => {
    const { turf_id, status } = req.body;
    try {
        const result = await Turf.findOneAndUpdate(
            { turf_id },
            { $set: { status } },
            { upsert: true }
        );
        res.status(200).json({ message: "Login request updated successfully", status: result.status });
    } catch (error) {
        res.status(500).json({ error: "Internal server error", msg: error });
    }
};

const getTurfInfoById = async (req, res) => {
    try {
        const { turf_id } = req.body;

        const profile = await draftTurfProfileModel.findOne({ turf_id });

        if (!profile) {
            return res.status(404).json({ error: "Turf profile not found" });
        }

        const turfName = await Turf.findOne({ turf_id }).select("registration_data.turfName");

        if (!turfName) {
            return res.status(404).json({ error: "Turf name not found" });
        }

        // const name = turfName.registration_data.turfName;

        const response = profile.toObject();

        response.turfName = turfName.registration_data.turfName;

        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ error: "Internal server error", message: error.message });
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
                    "turf_logo": "$turvesData.turf_logo",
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
        const users = await user.find().select('-password');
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
        const { code, type, selectedTurfs, selectedGrounds, startDate, endDate, slots, discountType, discount } = req.body;

        const turfsArray = JSON.parse(selectedTurfs);
        const groundsArray = JSON.parse(selectedGrounds);
        const slotsArray = JSON.parse(slots);

        const result = await couponModel.create(
            { code: code, type: type, selectedTurfs: turfsArray, selectedGrounds: groundsArray, startDate: startDate, endDate: endDate, slots: slotsArray, discountType: discountType, discount: discount },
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
    const { page, perPage, filterOption } = req.body;
    const pageNumber = parseInt(page) || 1;
    const itemsPerPage = parseInt(perPage) || 9999999;
    try {
        if (filterOption === "") {
            const coupons = await couponModel.find()
                .sort({ createdAt: -1 })
                .skip((pageNumber - 1) * itemsPerPage)
                .limit(itemsPerPage);
            res.status(200).json(coupons);
        } else {
            const coupons = await couponModel.find(
                { type: filterOption }
            )
                .sort({ createdAt: -1 })
                .skip((pageNumber - 1) * itemsPerPage)
                .limit(itemsPerPage);
            res.status(200).json(coupons);
        }

    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

const getAllCouponsByTurfidAndSlots = async (req, res) => {
    const { turf_id, slotsValue, bookingDate } = req.body;
    const parsedSlots = JSON.parse(slotsValue);
    try {
        const coupons = await couponModel.find({
            $or: [
                { 'selectedTurfs.value': turf_id },
                { 'type': '1' }
            ],
            'slots.value': { $all: parsedSlots.map(slot => `${slot.startTime} - ${slot.endTime}`) },
            'startDate': { $lte: bookingDate },
            'endDate': { $gte: bookingDate }
        });

        res.status(200).json({ coupons, parsedSlots: parsedSlots.map(slot => `${slot.startTime} - ${slot.endTime}`) });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};



const deleteCoupon = async (req, res) => {
    try {
        const { couponId } = req.body;
        await couponModel.deleteOne({ _id: couponId });
        res.status(200).json({ message: "Coupon deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


//TODO DASHBOARD ENDPOINTS

// count all turfs
const getAllTurfCount = async (req, res) => {
    try {
        const totalTurfs = await Turf.countDocuments();
        res.status(200).json(totalTurfs);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}


// count all turfs but only approved one by aggregating

const getAllApproveTurfCount = async (req, res) => {
    try {
        const totalTurfs = await Turf.aggregate([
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
                $match: {
                    "turfProfileData.status": "approved"
                }
            },
            {
                $count: "totalTurfs"
            }
        ])
        res.status(200).json(totalTurfs[0].totalTurfs);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}


//get pending announcement number

const getPendingAnnouncementCount = async (req, res) => {
    try {
        const totalAnnouncements = await Announcement.aggregate([
            {
                $match: {
                    status: "pending"
                }
            },
            {
                $count: "totalAnnouncements"
            }
        ])
        res.status(200).json(totalAnnouncements[0]?.totalAnnouncements || 0);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}

const getBookingCount = async (req, res) => {
    try {
        const totalBookings = await booking.countDocuments()
        res.status(200).json(totalBookings);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}

const getBookingsFlaggedForDeletion = async (req, res) => {
    try {
        const bookings = await booking.find({ deletionStatus: true })
        res.status(200).json(bookings)
    } catch (error) {
        res.status(500).json({ message: "Error occured while fetching bookings" })
    }
}

// Last 10 Added Turf

const getLastAddedTurfs = async (req, res) => {
    try {
        const totalTurfs = await Turf.aggregate([
            {
                $sort: {
                    "turf_id": -1
                }
            },
            {
                $limit: 10
            },

        ])
        res.status(200).json(totalTurfs);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}

//Last 10 Booking

const getLastBookings = async (req, res) => {
    try {
        const totalBookings = await booking.aggregate([
            {
                $sort: {
                    "createdAt": -1
                }
            },
            {
                $limit: 10
            }
        ])
        res.status(200).json(totalBookings);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};


// const getAllBookingHistory = async (req, res) => {
//     try {
//         const { turf_id, bookingDate, slotType, month, year } = req.body;

//         if (!turf_id) throw Error("Select a turf first")




//         const query = { turf_id };

//         if (bookingDate) query.bookingDate = bookingDate
//         if (slotType) query.slotType = slotType

//         if (month && year) {
//             const startDate = new Date(year, month - 1, 2);
//             const endDate = new Date(year, month, 0);

//             startDate.setHours(0, 0, 0, 0);
//             endDate.setHours(23, 59, 59, 999);

//             query.bookingDate = {
//                 $gte: startDate.toISOString().slice(0, 10),
//                 $lte: endDate.toISOString().slice(0, 10)
//             };
//         }





//         const allBookings = await booking.find(query);
//         res.json({ allBookings });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

const getAllBookingHistory = async (req, res) => {
    try {
        const { turf_id, bookingDate, slotType, month, year } = req.body;

        if (!turf_id) throw Error("Select a turf first");

        const pipeline = [];

        const matchStage = { $match: { turf_id } };

        if (bookingDate) matchStage.$match.bookingDate = bookingDate;
        if (slotType) matchStage.$match.slotType = slotType;

        if (month && year) {
            const startDate = new Date(year, month - 1, 2);
            const endDate = new Date(year, month, 0);

            startDate.setHours(0, 0, 0, 0);
            endDate.setHours(23, 59, 59, 999);

            matchStage.$match.bookingDate = {
                $gte: startDate.toISOString().slice(0, 10),
                $lte: endDate.toISOString().slice(0, 10)
            };
        }

        pipeline.push(matchStage);

        const lookupStage = {
            $lookup: {
                from: "TransactionHistory",
                localField: "_id",
                foreignField: "merchantInvoiceNumber",
                as: "transactionData"
            }
        };

        pipeline.push(lookupStage);

        const allBookings = await booking.aggregate(pipeline);

        res.json({ allBookings });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAllDeletedBookingHistory = async (req, res) => {
    try {
        const { bookingDate, slotType, month, year } = req.body;

        // if (!turf_id) throw Error("Select a turf first");

        const pipeline = [];

        const matchStage = { $match: { deletionStatus: true } };

        if (bookingDate) matchStage.$match.bookingDate = bookingDate;
        if (slotType) matchStage.$match.slotType = slotType;


        if (month && year) {
            const startDate = new Date(year, month - 1, 2);
            const endDate = new Date(year, month, 0);

            startDate.setHours(0, 0, 0, 0);
            endDate.setHours(23, 59, 59, 999);

            matchStage.$match.bookingDate = {
                $gte: startDate.toISOString().slice(0, 10),
                $lte: endDate.toISOString().slice(0, 10)
            };
        }


        pipeline.push(matchStage);
        const allBookings = await booking.aggregate(pipeline);

        res.json({ allBookings });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const deleteBooking = async (req, res) => {
    try {
        const { _id } = req.body;

        await booking.aggregate([
            { $match: { _id: new mongoose.Types.ObjectId(_id) } },
            { $unset: "deletionStatus" },
            { $merge: { into: 'deletedBookings' } }
        ]);
        await booking.deleteOne({ _id });

        const transactionInfo = await transactionHistoryModel.findOne({ merchantInvoiceNumber: _id });
        const refundDetails = {
            paymentID: transactionInfo?.paymentID || "0",
            trxID: transactionInfo?.trxID || "0",
            amount: transactionInfo?.amount || "0",
        }
        const bkashConfig = {
            base_url: 'https://tokenized.pay.bka.sh/v1.2.0-beta',
            username: '01329995147',
            password: 'X]|OBQyX7K;',
            app_key: 'G3kziF8bm2cmupNfxEIEamaLtc',
            app_secret: 'Tq3ur1qcmZ1Q00KMiogz0B5FjuefoDlSmqJUVaLmjUFyH77uSSYZ'
        }

        const result = await refundTransaction(bkashConfig, refundDetails)

        res.status(200).json({ message: 'Booking deleted.', transactionInfo });

    } catch (error) {
        res.status(500).json({ message: 'Error deleting booking', error: error.message });
    }
};

const getDuePaidAmount = async (req, res) => {
    try {
        const { turf_id } = req.body;

        const dueAmountResult = await booking.aggregate([
            {
                $match: {
                    "turf_id": turf_id,
                    "bookingMethod": "online",
                }
            },
            {
                $group: {
                    _id: "$turf_id",
                    totalDueAmount: {
                        $sum: {
                            $toDouble: "$payable.AdvanceAmmount"
                        }
                    }
                }
            }
        ]);

        const paidAmountResult = await turfWaletModel.aggregate([
            {
                $match: {
                    "turf_id": turf_id,
                }
            },
            {
                $group: {
                    _id: "$turf_id",
                    totalPaidAmount: {
                        $sum: {
                            $toDouble: "$paidAmount"
                        }
                    }
                }
            }
        ]);

        const dueAmount = dueAmountResult.length > 0 ? dueAmountResult[0].totalDueAmount : 0;
        const paidAmount = paidAmountResult.length > 0 ? paidAmountResult[0].totalPaidAmount : 0;

        res.status(200).json({ dueAmount, paidAmount });
    } catch (error) {
        res.status(500).json({ error: error.message || "Internal server error" });
    }
}

const getAllDuePaidAmount = async (req, res) => {
    try {
        // const { turf_id } = req.body;

        const dueAmountResult = await booking.aggregate([
            {
                $match: {
                    "bookingMethod": "online",
                }
            },
            {
                $group: {
                    _id: "$turf_id",
                    totalAmount: {
                        $sum: {
                            $toDouble: "$payable.AdvanceAmmount"
                        }
                    }
                }
            }
        ]);

        const paidAmountResult = await turfWaletModel.aggregate([

            {
                $group: {
                    _id: "$turf_id",
                    totalPaidAmount: {
                        $sum: {
                            $toDouble: "$paidAmount"
                        }
                    }
                }
            }
        ]);

        const turfsName = await Turf.find().select("registration_data.turfName turf_id registration_data.division registration_data.district");

        const mergedResult = dueAmountResult.map(due => {
            const paid = paidAmountResult.find(paid => paid._id === due._id);
            const turf = turfsName.find(t => t.turf_id === due._id);
            return {
                id: due._id,
                turfName: turf ? turf.registration_data.turfName : "N/A",
                division: turf ? turf.registration_data.division : "N/A",
                district: turf ? turf.registration_data.district : "N/A",
                totalDueAmount: due.totalAmount - +paid?.totalPaidAmount || 0,
                totalPaidAmount: paid ? paid.totalPaidAmount : 0
            };
        });

        res.status(200).json({ results: mergedResult });
    } catch (error) {
        res.status(500).json({ error: error.message || "Internal server error" });
    }
}


const submitTurfWalletData = async (req, res) => {

    try {
        const { turf_id, turfName, contact, paidAmount, dueAmount, trxId, reference, paymentMethod, paymentDate } = req.body;

        const result = await turfWaletModel.create(
            { turf_id: turf_id, turfName: turfName, contact: contact, paidAmount: paidAmount, dueAmount: dueAmount, trxId: trxId, reference: reference, paymentMethod: paymentMethod, paymentDate: paymentDate },
        );
        res.json({
            message: result,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error });
    }
};

const getWalletHistoryData = async (req, res) => {
    try {
        const { turf_id, selectedMonth } = req.body;
        const startDate = `${selectedMonth}-01`;
        const endDate = `${selectedMonth}-31`;

        let query = {
            paymentDate: {
                $gte: startDate,
                $lte: endDate
            }
        };

        if (turf_id) {
            query.turf_id = turf_id;
        }

        const result = await turfWaletModel.find(query);
        res.status(200).json(result);

    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}


const deleteWalletHistoryData = async (req, res) => {
    try {
        const { id } = req.body;

        const result = await turfWaletModel.deleteOne({ _id: id });

        if (result.deletedCount === 1) {
            res.status(200).json({ ok: true, message: "Wallet history deleted successfully" });
        }
        else {
            res.status(404).json({ ok: false, message: "Wallet history not found" });
        }

    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}

const getTotalRefundedData = async (req, res) => {
    const { selectedMonth } = req.body;
    const startDate = `${selectedMonth}-01`;
    const endDate = `${selectedMonth}-31`;

    try {
        const deletedBookingsCollection = mongoose.connection.collection('deletedBookings');
        const result = await deletedBookingsCollection.aggregate([
            {
                $match: {
                    bookingMethod: "online",
                    "createdAt": {
                        $gte: new Date(startDate),
                        $lte: new Date(endDate)
                    }
                }
            },
            {
                $group: {
                    _id: "$turf_id",
                    totalCount: { $sum: 1 },
                    totalRefunded: { $sum: { $toInt: "$payable.AdvanceAmmount" } }
                }
            },
            {
                $lookup: {
                    from: "turves", // Name of the collection to join
                    localField: "_id", // Field from the 'deletedBookings' collection
                    foreignField: "turf_id", // Field from the 'turves' collection
                    as: "turfDetails" // Alias for the joined documents
                }
            },
            {
                $unwind: "$turfDetails" // Deconstruct the 'turfDetails' array
            },
            {
                $project: {
                    _id: 1,
                    totalCount: 1,
                    totalRefunded: 1,
                    turfName: "$turfDetails.registration_data.turfName"
                }
            }
        ]).toArray();

        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
};

const getAllApprovedTournament = async (req, res) => {
    const { month } = req.body;
    const startDate = `${month}-01`;
    const endDate = `${month}-31`;
    try {
        const tournaments = await tournamentModel.find(
            {
                status: "approved",
                deadline: {
                    $gte: startDate,
                    $lte: endDate
                }
            }
        ).sort({ createdAt: -1 });

        res.status(200).json({ tournaments });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}

const getAllTournaments = async (req, res) => {
    const { month } = req.body;
    const startDate = `${month}-01`;
    const endDate = `${month}-31`;
    try {
        const tournaments = await tournamentModel.find(
            {
                deadline: {
                    $gte: startDate,
                    $lte: endDate
                }
            }
        ).sort({ createdAt: -1 });

        res.status(200).json({ tournaments });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}

const submitTournamentWalletData = async (req, res) => {

    try {
        const { tournament_id, tournamentName, contact, paidAmount, dueAmount, trxId, reference, paymentMethod, paymentDate } = req.body;

        const result = await tournamentWaletModel.create(
            { tournament_id: tournament_id, tournamentName: tournamentName, contact: contact, paidAmount: paidAmount, dueAmount: dueAmount, trxId: trxId, reference: reference, paymentMethod: paymentMethod, paymentDate: paymentDate },
        );
        res.json({
            message: result,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error });
    }
};

const getTournamentWalletHistoryData = async (req, res) => {
    try {
        const { tournament_id, selectedMonth } = req.body;
        // const startDate = `${selectedMonth}-01`;
        // const endDate = `${selectedMonth}-31`;

       

        if (tournament_id) {
            const result = await tournamentWaletModel.find({tournament_id});
        res.status(200).json(result);
        }

       

    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}


const deleteTournamentWalletHistoryData = async (req, res) => {
    try {
        const { id } = req.body;

        const result = await tournamentWaletModel.deleteOne({ _id: id });

        if (result.deletedCount === 1) {
            res.status(200).json({ ok: true, message: "Wallet history deleted successfully" });
        }
        else {
            res.status(404).json({ ok: false, message: "Wallet history not found" });
        }

    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
}

const updateTournamentStatus = async (req, res) => {
    try {
        const { tournament_id, status } = req.body;
        const updatedTournament = await tournamentModel.findOneAndUpdate(
            {tournament_id},
            { status },
            { upsert: false, new: true }
        );
        if (updatedTournament) {
            res.status(200).json({ message: "Tournament status updated successfully", status: updatedTournament.status });
        } else {
            res.status(404).json({ error: "Tournament not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(200).json({ error: "Internal server error" , msg : error});
    }
}
 


module.exports = {
    registerAdminUser,
    loginAdminUser,
    getAdminProfile,
    getMatchRequests,
    getAdminUsers,
    getLoginRequest,
    updateLoginRequest,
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
    getAllCouponsByTurfidAndSlots,
    deleteCoupon,

    getAllTurfCount,
    getAllApproveTurfCount,
    getPendingAnnouncementCount,
    getBookingCount,
    getBookingsFlaggedForDeletion,
    getLastAddedTurfs,
    getLastBookings,
    getAllBookingHistory,
    getAllDeletedBookingHistory,
    deleteBooking,
    getDuePaidAmount,
    getAllDuePaidAmount,
    submitTurfWalletData,
    getWalletHistoryData,
    deleteWalletHistoryData,
    getTotalRefundedData,


    getAllApprovedTournament,
    getAllTournaments,
    submitTournamentWalletData,
    getTournamentWalletHistoryData,
    deleteTournamentWalletHistoryData,
    updateTournamentStatus
};