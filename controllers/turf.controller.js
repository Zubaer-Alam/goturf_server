const Turf = require("../models/turf/turfOwner.model");
const TurfProfile = require("../models/turf/turfProfile.model");
const Announcement = require("../models/turf/turfAnnouncement.model");
const Review = require("../models/turf/review.model");
const turfExpense = require("../models/turf/turfExpense.model");
const { createToken, uploadFile } = require("../util");
const draftTurfProfileModel = require("../models/turf/draftTurfProfile.model");
const Booking = require("../models/booking.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const validator = require("validator");
const turfWaletModel = require("../models/admin/turfWalet.model");
const couponModel = require("../models/coupon/coupon.model");

const registerTurf = async (req, res) => {
  try {
    const turf_id = await Turf.register(req.body);
    const token = createToken(turf_id);

    res
      .status(200)
      .json({ turf_id, token, message: "Turf registered successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Internal Server Error", message: error.message });
  }
};

const loginTurf = async (req, res) => {
  const { contactNumber, password } = req.body;
  try {
    const turf_id = await Turf.login(contactNumber, password);
    const token = createToken(turf_id);
    res.status(200).json({ message: "Logged In", token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const updateTurfToken = async (req, res) => {
  const { fcmToken, turf_id } = req.body;
  try {
    await Turf.findOneAndUpdate(
      { turf_id },
      { fcm_token: [fcmToken] },
      { upsert: true, new: true }
    );


    res.status(200).json({ message: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
}

const checkAuth = async (req, res) => {
  const { token } = req.body;
  try {
    const { id } = jwt.verify(token, "appleisgoodforhealth");
    const data = await Turf.findOne({ turf_id: id });

    res.status(200).json({ message: true, data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const checkTurfUser = async (req, res) => {
  const { number } = req.body;
  try {
    const user = await Turf.findOne({
      "registration_data.contactNumber": number,
    });

    if (user) {
      res.status(200).json({ exists: true });
    } else {
      res.status(200).json({ exists: false });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const addCoverPhoto = async (req, res) => {
  try {
    const { turf_id } = req.body;
    const coverPhotoName = await uploadFile(req.files.image, "image");

    await Turf.findOneAndUpdate(
      { turf_id },
      { cover_photo: coverPhotoName },
      { upsert: true, new: true }
    );
    res.status(200).json({
      message: "Cover photo saved successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const addTurfLogo = async (req, res) => {
  try {
    const { turf_id } = req.body;
    const turfLogoName = await uploadFile(req.files.image, "image");

    await Turf.findOneAndUpdate(
      { turf_id },
      { turf_logo: turfLogoName },
      { upsert: true, new: true }
    );
    res.status(200).json({
      message: "Turf Logo saved successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getTurfById = async (req, res) => {
  const { turf_id } = req.body;
  try {
    const turf = await Turf.findOne({ turf_id }).select(
      "-registration_data.password"
    );
    const turfProfile = await TurfProfile.findOne({ turf_id }).select(
      "-accounts -basic.owner_name -basic.owner_nid -basic.license"
    );
    if (!turfProfile) return res.status(200).json({ turf });

    res.status(200).json({ turf, turfProfile });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getTurfAllInformationById = async (req, res) => {
  const { turf_id, _id } = req.body;
  let query = {};

  if (turf_id !== undefined) {
    query.turf_id = turf_id;
  } else if (_id !== undefined) {
    query._id = _id;
  } else {
    return res.status(400).json({ error: "Missing turf_id or _id" });
  }

  try {
    const turf = await Turf.findOne(query).select(
      "-registration_data.password"
    );

    if (!turf) {
      return res.status(404).json({ error: "Turf not found" });
    }

    const turfProfile = await TurfProfile.findOne({
      turf_id: turf.turf_id || "N/A",
      status: "approved",
    });

    if (!turfProfile) {
      return res.status(200).json({ turf });
    }

    res.status(200).json({ turf, turfProfile });
  } catch (error) {
    console.error(error); // Log the error for debugging purposes
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getAllTurfs = async (req, res) => {
  try {
    const turfs = await Turf.find().select("-registration_data.password");
    res.status(200).json({ turfs });
  } catch (error) {
    res.status(500).json({ message: "Server e shomossha" });
  }
};

const getAllTurfsCount = async (req, res) => {
  try {
    const count = await Turf.countDocuments({});
    res.status(200).json({ count });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getApprovedTurfs = async (req, res) => {
  const {
    turfName,
    location,
    division,
    district,
    category,
    minPrice,
    maxPrice,
    isFeatured,
  } = req.body;

  try {
    const pipeline = [
      {
        $lookup: {
          from: "turfprofiles",
          localField: "turf_id",
          foreignField: "turf_id",
          as: "profile",
        },
      },
      {
        $unwind: "$profile",
      },
      {
        $match: { "profile.status": "approved", status: "approved" },
      },
    ];

    if (turfName) {
      pipeline.unshift({
        $match: {
          "registration_data.turfName": { $regex: new RegExp(turfName, "i") },
        },
      });
    }

    if (location) {
      pipeline.unshift({
        $match: {
          "registration_data.address": { $regex: new RegExp(location, "i") },
        },
      });
    }

    if (division) {
      pipeline.unshift({
        $match: {
          "registration_data.division": { $regex: new RegExp(division, "i") },
        },
      });
    }

    if (district) {
      pipeline.unshift({
        $match: {
          "registration_data.district": { $regex: new RegExp(district, "i") },
        },
      });
    }

    if (category) {
      //   pipeline.push({
      //     $match: {
      //       "profile.grounds": {
      //         $elemMatch: {
      //           sportsType: category,
      //         },
      //       },
      //     },
      //   });

      /* 
      {ground?.groundName} {" "}
      ({ground?.sportsType === "football" && "Football"}
      {ground?.sportsType === "cricket" && "Cricket"}
      {ground?.sportsType === "badminton" && "Badminton"}
      {ground?.sportsType === "basketball" && "Basketball"}
      {ground?.sportsType === "paintball" && "Paintball"}
      {ground?.sportsType === "swimming pool" && "Swimming Pool"}
      {ground?.sportsType === "e-sports" && "E-Sports"}
      {ground?.sportsType === "hybrid" && "Football/Cricket/Badminton"}
      {ground?.sportsType === "hybrid1" && "Football/Cricket"}
      {ground?.sportsType === "hybrid2" && "Cricket/Badminton"})
      */

      if (category === 'football') {
        pipeline.push({
          $match: {
            "profile.grounds": {
              $elemMatch: {
                sportsType: { $in:  ['football', 'hybrid', 'hybrid1'] },
              },
            },
          },
        });
      }
      else if (category === 'cricket') {
        pipeline.push({
          $match: {
            "profile.grounds": {
              $elemMatch: {
                sportsType: { $in: ['cricket', 'hybrid', 'hybrid1', 'hybrid2'] },
              },
            },
          },
        });
      }
      else if (category === 'badminton') {
        pipeline.push({
          $match: {
            "profile.grounds": {
              $elemMatch: {
                sportsType: { $in: ['badminton', 'hybrid', 'hybrid2'] },
              },
            },
          },
        });
      }
      else if (category === 'basketball') {
        pipeline.push({
          $match: {
            "profile.grounds": {
              $elemMatch: {
                sportsType: 'basketball',
              },
            },
          },
        });
      }
      else if (category === 'paintball') {
        pipeline.push({
          $match: {
            "profile.grounds": {
              $elemMatch: {
                sportsType: 'paintball',
              },
            },
          },
        });
      }
      else if (category === 'swimming pool') {
        pipeline.push({
          $match: {
            "profile.grounds": {
              $elemMatch: {
                sportsType: 'swimming pool',
              },
            },
          },
        });
      }
      else if (category === 'e-sports') {
        pipeline.push({
          $match: {
            "profile.grounds": {
              $elemMatch: {
                sportsType: 'e-sports',
              },
            },
          },
        });
      }
    }

    if (minPrice && maxPrice) {
      pipeline.push({
        $match: {
          "profile.grounds": {
            $elemMatch: {
              $or: [
                {
                  "groundConfig.DayPrice": {
                    $gte: String(minPrice),
                    $lte: String(maxPrice),
                  },
                },
                {
                  "groundConfig.NightPrice": {
                    $gte: String(minPrice),
                    $lte: String(maxPrice),
                  },
                },
                {
                  "groundConfig.EveningPrice": {
                    $gte: String(minPrice),
                    $lte: String(maxPrice),
                  },
                },
              ],
            },
          },
        },
      });
    }

    pipeline.push({
      $lookup: {
        from: "reviews",
        localField: "turf_id",
        foreignField: "turf_id",
        as: "reviews",
      },
    });

    if (isFeatured && isFeatured !== "All") {
      pipeline.push({
        $match: { "profile.isFeatured": true },
      });
    }

    pipeline.push({
      $project: {
        "profile.accounts": 0,
        "profile.basic": 0,
        "profile.faq": 0,
        "profile.grounds": 0,
        "profile.status": 0,
        "profile._id": 0,
        "profile.turf_id": 0,
        // "profile.isFeatured": 1,

        "registration_data.password": 0,
      },
    });

    pipeline.push({
      $sort: { "profile.isFeatured": -1 }, // Sort in descending order
    });

    const result = await Turf.aggregate(pipeline);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getDiscountedTurfs = async (req, res) => {
  try {
    const currentDate = new Date().toISOString().slice(0, 10);

    const coupons = await couponModel.find({
      startDate: { $lte: currentDate },
      endDate: { $gte: currentDate },
    });

    const turfIDs = coupons.flatMap((coupon) =>
      coupon.selectedTurfs.map((turf) => turf.value)
    );

    res.status(200).json({ turfIDs });
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
};

const getApprovedTurfCount = async (req, res) => {
  try {
    const count = await TurfProfile.countDocuments({ status: "approved" });
    res.status(200).json({ count });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getNearByTurfs = async (req, res) => {
  const { division } = req.body;

  try {
    const pipeline = [
      {
        $lookup: {
          from: "turfprofiles",
          localField: "turf_id",
          foreignField: "turf_id",
          as: "profile",
        },
      },
      {
        $unwind: "$profile",
      },
      {
        $match: { "profile.status": "approved", status: "approved" },
      },
    ];

    if (division) {
      pipeline.unshift({
        $match: {
          "registration_data.division": { $regex: new RegExp(division, "i") },
        },
      });
    }

    pipeline.push({
      $lookup: {
        from: "reviews",
        localField: "turf_id",
        foreignField: "turf_id",
        as: "reviews",
      },
    });

    pipeline.push({
      $project: {
        "profile.accounts": 0,
        "profile.basic": 0,
        "profile.faq": 0,
        "profile.grounds": 0,
        "profile.status": 0,
        "profile._id": 0,
        "profile.turf_id": 0,
        "registration_data.password": 0,
      },
    });

    pipeline.push({
      $sample: { size: 4 }
    });

    const result = await Turf.aggregate(pipeline);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getFeaturedTurfs = async (req, res) => {
  try {
    const pipeline = [
      {
        $lookup: {
          from: "turfprofiles",
          localField: "turf_id",
          foreignField: "turf_id",
          as: "profile",
        },
      },
      { $unwind: "$profile" },
      { $match: { "profile.isFeatured": true } },
    ];

    pipeline.push({
      $project: {
        profile: 0,
        "registration_data.password": 0,
      },
    });

    pipeline.push({
      $lookup: {
        from: "reviews",
        localField: "turf_id",
        foreignField: "turf_id",
        as: "reviews",
      },
    });

    const result = await Turf.aggregate(pipeline);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const featureTurf = async (req, res) => {
  try {
    const { _id } = req.body;

    const turfProfile = await TurfProfile.findByIdAndUpdate(
      _id,
      { isFeatured: true },
      { new: true }
    );

    if (turfProfile) {
      return res
        .status(200)
        .json({ message: "Turf profile updated to featured successfully" });
    } else {
      return res.status(404).json({ error: "Turf profile not found" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ error: "Internal server error", message: error.message });
  }
};

const addBasic = async (req, res) => {
  try {
    const { turf_id, basic } = req.body;
    const {
      mapLink,
      aboutTurf,
      ownerName,
      facilities,
      imagesNID,
      imagesLicence,
    } = JSON.parse(basic);

    let ownerNIDFilename = imagesNID,
      licenseFilename = imagesLicence;

    if (req.files?.imagesNID !== undefined) {
      ownerNIDFilename = await uploadFile(req.files.imagesNID, "image");
    }
    if (req.files?.imagesLicence !== undefined) {
      licenseFilename = await uploadFile(req.files.imagesLicence, "image");
    }

    const updateObject = {
      status: "pending",
      "basic.about": aboutTurf,
      "basic.mapLink": mapLink,
      "basic.owner_name": ownerName,
      "basic.owner_nid": ownerNIDFilename,
      "basic.license": licenseFilename,
      "basic.facilities": facilities,
    };

    const result = await draftTurfProfileModel.findOneAndUpdate(
      { turf_id },
      updateObject,
      { upsert: true, new: true }
    );

    res.json({
      message: "Basic info saved successfully",
      updatedTurfProfile: result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error });
  }
};

const getTurfData = async (req, res) => {
  try {
    const { turf_id, requirement } = req.body;
    const turfProfile = await TurfProfile.findOne({ turf_id });

    if (!turfProfile)
      return res.status(404).json({ error: "Turf profile not found" });

    if (!requirement) return res.status(200).json(turfProfile);

    const data = {
      information: turfProfile[requirement],
      status: turfProfile.status,
    } || { error: "Invalid requirement" };
    res.status(200).json({ data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getTurfInfo = async (req, res) => {
  const { turf_id } = req.body;
  try {
    const turf = await Turf.findOne({ turf_id }).select(
      "-registration_data.password"
    );
    const turfProfile = await TurfProfile.findOne({ turf_id }).select(
      "status disableBookingDate isFeatured"
    );
    return res.status(200).json({ turf, turfProfile });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const addGround = async (req, res) => {
  try {
    const { turf_id, grounds, status } = req.body;
    const groundsdata = JSON.parse(grounds);

    const result = await draftTurfProfileModel.findOneAndUpdate(
      { turf_id },
      {
        status: "pending",
        grounds: groundsdata,
      },
      { upsert: true, new: true }
    );

    res.json({
      message: "Ground data added successfully",
      updatedTurfProfile: result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error });
  }
};

const addAccount = async (req, res) => {
  try {
    const { turf_id, bank, bkash, nagad, status } = req.body;

    const accountData = {
      accounts: {
        bank: JSON.parse(bank),
        bkash: JSON.parse(bkash),
        nagad: JSON.parse(nagad),
      },
    };

    const updatedTurfProfile = await draftTurfProfileModel.findOneAndUpdate(
      { turf_id },
      { $set: { status: "pending", accounts: accountData.accounts } },
      { upsert: true, new: true }
    );

    res.json({
      message: "Account data saved successfully",
      updatedTurfProfile,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const addFAQ = async (req, res) => {
  try {
    const { faq, turf_id } = req.body;
    await draftTurfProfileModel.findOneAndUpdate(
      { turf_id },
      { faq: JSON.parse(faq) },
      { upsert: true, new: true }
    );

    res.status(200).json({
      message: "FAQ data updated successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getLastDraftStatus = async (req, res) => {
  try {
    const { turf_id, requirement } = req.body;
    const turfProfile = await draftTurfProfileModel.findOne({ turf_id });

    if (!turfProfile) return res.status(404).json({ error: "Draft not found" });

    const data = {
      information: turfProfile[requirement],
      status: turfProfile.status,
    } || { error: "Invalid requirement" };
    res.status(200).json({ data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const postAnnouncement = async (req, res) => {
  try {
    const { turf_id, text } = req.body;
    let imageName = "";
    if (req.files && req.files.image) {
      imageName = await uploadFile(req.files.image, "image");
    }

    const newAnnouncement = new Announcement({
      turf_id,
      text,
      image: imageName,
    });

    await newAnnouncement.save();

    res.status(201).json({ message: "Announcement created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "An error occurred while creating the announcement",
      error,
    });
  }
};

const deleteAnnouncement = async (req, res) => {
  try {
    const { _id } = req.body;
    await Announcement.findByIdAndDelete({ _id });
    res.status(200).json({ message: "Announcement Deleted" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const updateAnnouncement = async (req, res) => {
  try {
    const { _id } = req.body;
    await Announcement.findByIdAndUpdate(
      { _id },
      { $set: req.body },
      { upsert: true, new: false }
    );
    res.status(200).json({ message: "Announcement Updated" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getAnnouncementsById = async (req, res) => {
  const { turf_id, page, perPage } = req.body;
  const pageNumber = parseInt(page) || 1;
  const itemsPerPage = parseInt(perPage) || 20;

  try {
    const totalAnnouncements = await Announcement.countDocuments({ turf_id });
    const totalPages = Math.ceil(totalAnnouncements / itemsPerPage);

    const announcements = await Announcement.find({ turf_id })
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * itemsPerPage)
      .limit(itemsPerPage);

    res
      .status(200)
      .json({ announcements, totalPages, currentPage: pageNumber });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "An error occurred while fetching announcements" });
  }
};

const getApprovedAnnouncementsById = async (req, res) => {
  const { turf_id, page, perPage } = req.body;
  const pageNumber = parseInt(page) || 1;
  const itemsPerPage = parseInt(perPage) || 20;

  try {
    const totalAnnouncements = await Announcement.countDocuments({
      turf_id,
      status: "approved",
    });
    const totalPages = Math.ceil(totalAnnouncements / itemsPerPage);

    const announcements = await Announcement.find({
      turf_id,
      status: "approved",
    })
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * itemsPerPage)
      .limit(itemsPerPage);

    res
      .status(200)
      .json({ announcements, totalPages, currentPage: pageNumber });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "An error occurred while fetching announcements" });
  }
};

const getApprovedAnnouncements = async (req, res) => {
  const { page, perPage } = req.body;
  const pageNumber = parseInt(page) || 1;
  const itemsPerPage = parseInt(perPage) || 9999999;

  try {
    const totalAnnouncements = await Announcement.countDocuments();
    const totalPages = Math.ceil(totalAnnouncements / itemsPerPage);

    const announcements = await Announcement.aggregate([
      {
        $match: {
          status: "approved",
        },
      },
      {
        $lookup: {
          from: "turves",
          localField: "turf_id",
          foreignField: "turf_id",
          as: "turfData",
        },
      },
      {
        $unwind: "$turfData",
      },
      {
        $project: {
          text: 1,
          status: 1,
          image: 1,
          createdAt: 1,
          turf_logo: "$turfData.turf_logo",
          turfName: "$turfData.registration_data.turfName",
          turf_id: "$turfData.turf_id",
        },
      },
    ])
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * itemsPerPage)
      .limit(itemsPerPage);

    res
      .status(200)
      .json({ announcements, totalPages, currentPage: pageNumber });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "An error occurred while fetching announcements" });
  }
};

const addTurfExpense = async (req, res) => {
  try {
    const { turf_id, date, head, description, mode, amount } = req.body;
    turfExists = await Turf.findOne({ turf_id });

    if (!turfExists) return res.status(400).json({ error: "Turf not found" });

    const expense = new turfExpense(req.body);
    await expense.save();
    res.status(200).json({ message: "Turf Expense upserted" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteTurfExpense = async (req, res) => {
  try {
    const { _id } = req.body;
    await turfExpense.findByIdAndDelete({ _id });
    res.status(200).json({ message: "Turf Expense Deleted" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const updateTurfExpense = async (req, res) => {
  try {
    const { _id } = req.body;
    await turfExpense.findByIdAndUpdate(
      { _id },
      { $set: req.body },
      { upsert: true, new: false }
    );
    res.status(200).json({ message: "Turf Expense Updated" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getTurfExpenses = async (req, res) => {
  const { turf_id } = req.body;
  try {
    const results = await turfExpense.find({ turf_id });
    res.status(200).json({ results });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "An error occurred while fetching expenses" });
  }
};

const dailyExpenseByTurf = async (req, res) => {
  const { turf_id, date } = req.body;
  try {
    const results = await turfExpense.find({ turf_id, date });
    res.status(200).json({ results });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "An error occurred while fetching expenses" });
  }
};

const dailyExpense = async (req, res) => {
  try {
    let targetDate = req.body.date ? new Date(req.body.date) : new Date();
    const { turf_id } = req.body;
    const expenses = await turfExpense.find({
      turf_id,
      date: targetDate.toISOString().slice(0, 10),
    });

    let amount = 0;
    for (const expense of expenses) {
      if (expense.amount) amount += parseFloat(expense.amount);
    }
    res.status(200).json({ amount });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
};

const monthlyExpense = async (req, res) => {
  const { month, year, turf_id } = req.body;
  targetDate = new Date(`${year}-${month}-01`);

  try {
    let startDate = new Date(
      targetDate.getFullYear(),
      targetDate.getMonth(),
      2
    );
    let endDate = new Date(
      targetDate.getFullYear(),
      targetDate.getMonth() + 1,
      0
    );

    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);

    if (
      month &&
      year &&
      (targetDate.getMonth() + 1 !== parseInt(month) ||
        targetDate.getFullYear() !== parseInt(`${year}`))
    ) {
      return res
        .status(401)
        .json({ message: "Invalid Month and Year combination" });
    }

    const expenses = await turfExpense.find({
      turf_id,
      date: {
        $gte: startDate.toISOString().slice(0, 10),
        $lte: endDate.toISOString().slice(0, 10),
      },
    });

    let amount = 0;
    for (const expense of expenses) {
      if (expense.amount) amount += parseFloat(expense.amount);
    }

    return res.status(200).json({ amount, expenses });
  } catch (error) {
    return res.status(500).json({ error: "Server Error" });
  }
};

const addReview = async (req, res) => {
  const { turf_id, user_id, rating, comment } = req.body;

  try {
    const existingReview = await Review.findOne({ turf_id, user_id });

    if (existingReview) {
      return res
        .status(200)
        .json({ message: "You have already reviewed this turf" });
    }

    const prevBooking = await Booking.findOne({ turf_id, user_id });

    if (!prevBooking) {
      return res.status(200).json({ message: "You have'nt booked this turf" });
    }

    const newReview = new Review({
      turf_id,
      user_id,
      rating,
      comment,
    });

    await newReview.save();

    res
      .status(201)
      .json({ message: "Review added successfully", review: newReview });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to add review", message: error.message });
  }
};

const getTurfRatingById = async (req, res) => {
  const { turf_id } = req.body;

  try {
    const aggregationPipeline = [
      { $match: { turf_id } },
      {
        $group: {
          _id: null,
          count: { $sum: 1 },
          totalRating: { $sum: "$rating" },
        },
      },
    ];

    const result = await Review.aggregate(aggregationPipeline);

    if (!result.length) {
      return res.status(404).json({ error: "No reviews found for this turf" });
    }
    const { count, totalRating } = result[0];
    const averageRating = totalRating / count;

    res.status(200).json({ averageRating, count });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to get turf rating", message: error.message });
  }
};

const getTurfReviewsById = async (req, res) => {
  const { turf_id } = req.body;

  try {
    const reviews = await Review.aggregate([
      {
        $match: { turf_id },
      },
      {
        $lookup: {
          from: "users",
          localField: "user_id",
          foreignField: "user_id",
          as: "user",
        },
      },
      {
        $unwind: "$user",
      },
      {
        $project: {
          _id: 0,
          rating: 1,
          comment: 1,
          userName: "$user.name",
          profileImage: "$user.profileImage",
        },
      },
    ]);

    if (!reviews || reviews.length === 0) {
      return res.status(404).json({ error: "No reviews found for this turf" });
    }

    res.status(200).json(reviews);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to get turf reviews", message: error.message });
  }
};

const changePassword = async (req, res) => {
  const { turf_id, oldPassword, newPassword } = req.body;

  try {
    const user = await Turf.findOne({ turf_id });

    if (!user) {
      return res.status(200).json({ ok: false, message: "User not found" });
    }

    const match = await bcrypt.compare(
      oldPassword,
      user.registration_data.password
    );

    if (!match) {
      return res
        .status(200)
        .json({ ok: false, message: "Incorrect Old Password" });
    }

    if (!validator.isStrongPassword(newPassword)) {
      res.status(200).json({
        ok: false,
        message:
          "Please ensure your password contains at least 8 characters, including uppercase and lowercase letters, numbers, and special characters.",
      });
    } else {
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      const result = await Turf.findOneAndUpdate(
        { turf_id },
        { $set: { "registration_data.password": hashedPassword } },
        { upsert: true, new: true }
      );

      res
        .status(200)
        .json({ ok: true, message: "Password updated successfully" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to update password", message: error.message });
  }
};

const updateContactNumber = async (req, res) => {
  const { turf_id, contactNumber, password } = req.body;

  try {
    const user = await Turf.findOne({ turf_id });

    if (!user) {
      return res.status(200).json({ ok: false, message: "User not found" });
    }

    const match = await bcrypt.compare(
      password,
      user.registration_data.password
    );

    if (!match) {
      return res.status(200).json({ ok: false, message: "Incorrect Password" });
    } else {
      const checkNumber = await Turf.findOne({
        "registration_data.contactNumber": contactNumber,
      });

      if (checkNumber) {
        res
          .status(200)
          .json({ ok: false, message: "Contact number already used!" });
      } else {
        if (!validator.isMobilePhone(contactNumber, "bn-BD")) {
          res.status(200).json({ ok: false, message: "Invalid Number" });
        } else {
          const result = await Turf.findOneAndUpdate(
            { turf_id },
            { $set: { "registration_data.contactNumber": contactNumber } },
            { upsert: true, new: true }
          );
          res
            .status(200)
            .json({ ok: true, message: "Contact number updated successfully" });
        }
      }
    }
  } catch (error) {
    res.status(500).json({
      error: "Failed to update contact number",
      message: error.message,
    });
  }
};

const toggleBooking = async (req, res) => {
  const { turf_id, startDate, endDate } = req.body;

  try {
    const result = await TurfProfile.findOneAndUpdate(
      { turf_id },
      { $set: { disableBookingDate: { startDate, endDate } } },
      { upsert: true, new: true }
    );

    res.status(200).json({ ok: true, message: "Booking slot reversed" });
  } catch (error) {
    res.status(500).json({
      error: "Failed to reverse booking availability",
      message: error,
    });
  }
};

const deleteTurf = async (req, res) => {
  const { turf_id } = req.body;

  try {
    await Turf.deleteMany({ turf_id });
    await TurfProfile.deleteMany({ turf_id });
    await Announcement.deleteMany({ turf_id });
    await Review.deleteMany({ turf_id });
    await turfExpense.deleteMany({ turf_id });
    await Booking.deleteMany({ turf_id });

    res.status(200).json({ message: "Documents removed successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error removing documents" });
  }
};

const getTurfWalletData = async (req, res) => {
  const { turf_id, selectedMonth } = req.body;

  const startDate = `${selectedMonth}-01T00:00:00.000Z`;
  const endDate = `${selectedMonth}-31T23:59:59.999Z`;

  try {
    const turfWaletData = await Booking.aggregate([
      {
        $match: {
          turf_id: turf_id,
          bookingMethod: "online",
          createdAt: {
            $gte: new Date(startDate),
            $lte: new Date(endDate),
          },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
            day: { $dayOfMonth: "$createdAt" },
          },
          numberOfBooking: { $sum: 1 },
          sumAdvancePayment: { $sum: { $toDouble: "$payable.AdvanceAmmount" } },
          sumPaidAmount: { $sum: { $toDouble: "$payable.paidAmmount" } },
          walletBalance: {
            $sum: {
              $subtract: [
                { $sum: { $toDouble: "$payable.AdvanceAmmount" } },
                {
                  $multiply: [
                    { $sum: { $toDouble: "$payable.paidAmmount" } },
                    0.0,
                  ],
                },
              ],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          date: {
            $dateFromParts: {
              year: "$_id.year",
              month: "$_id.month",
              day: "$_id.day",
            },
          },
          numberOfBooking: 1,
          sumAdvancePayment: 1,
          sumPaidAmount: 1,
          walletBalance: 1,
        },
      },
    ]);

    res.status(200).json(turfWaletData);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getRecieveWalletAmount = async (req, res) => {
  const { turf_id } = req.body;

  try {
    const result = await turfWaletModel.aggregate([
      {
        $match: {
          turf_id: turf_id,
        },
      },
      {
        $group: {
          _id: "$turf_id",
          totalPaidAmount: {
            $sum: {
              $toDouble: "$paidAmount",
            },
          },
          lastPaymentDate: {
            $last: "$paymentDate",
          },
        },
      },
    ]);

    if (result.length === 0) {
      return res.status(200).json({ message: "No data found" });
    }

    res.status(200).json(result[0]);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  getLastDraftStatus,
  registerTurf,
  loginTurf,
  checkAuth,
  checkTurfUser,
  addCoverPhoto,
  addTurfLogo,
  getAllTurfs,
  getAllTurfsCount,
  getTurfById,
  addReview,
  getTurfReviewsById,
  getTurfRatingById,
  getTurfAllInformationById,
  getApprovedTurfs,
  getApprovedTurfCount,
  getNearByTurfs,
  getFeaturedTurfs,
  featureTurf,
  addBasic,
  getTurfInfo,
  getTurfData,
  addGround,
  addAccount,
  addFAQ,
  postAnnouncement,
  deleteAnnouncement,
  updateAnnouncement,
  getApprovedAnnouncements,
  getApprovedAnnouncementsById,
  getAnnouncementsById,
  addTurfExpense,
  deleteTurfExpense,
  updateTurfExpense,
  dailyExpense,
  dailyExpenseByTurf,
  monthlyExpense,
  getTurfExpenses,
  changePassword,
  updateContactNumber,
  toggleBooking,
  deleteTurf,
  getTurfWalletData,
  getRecieveWalletAmount,
  getDiscountedTurfs,
  updateTurfToken,
};
