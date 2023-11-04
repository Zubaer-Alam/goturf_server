const Turf = require("../models/turf/turfOwner.model");
const TurfProfile = require("../models/turf/turfProfile.model");
const Announcement = require("../models/turf/turfAnnouncement.model");
const {createToken, uploadFile} = require("../util");

const registerTurf = async (req, res) => {
    try {
        const turf_id = await Turf.register(req.body);
        const token = createToken(turf_id);
        res
            .cookie("jwt", token)
            .status(200)
            .json({turf_id, message: "Turf registered successfully"});
    } catch (error) {
        console.log(error);
        res.status(500).json({error: error.message});
    }
};

const loginTurf = async (req, res) => {
    const {contactNumber, password} = req.body;
    try {
        const turf_id = await Turf.login(contactNumber, password);
        const token = createToken(turf_id);
        res
            .cookie("jwt", token)
            .status(200)
            .json({turf_id, message: "Logged In"});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

const addBasic = async (req, res) => {
    try {
        const {turf_id, basic} = req.body;
        const {location, aboutTurf, ownerName, facilities} = JSON.parse(basic);

        const ownerNIDFilename = await uploadFile(req.files.imagesNID, "image");
        const licenseFilename = await uploadFile(req.files.imagesLicence, "image");

        const updateObject = {
            status: "draft",
            "basic.location": location,
            "basic.about": aboutTurf,
            "basic.owner_name": ownerName,
            "basic.owner_nid": ownerNIDFilename,
            "basic.license": licenseFilename,
            "basic.facilities": facilities,
        };

        const result = await TurfProfile.findOneAndUpdate(
            {turf_id},
            updateObject,
            {upsert: true, new: true}
        );

        res.json({
            message: "Basic info saved successfully",
            updatedTurfProfile: result,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Internal server error"});
    }
};

const getTurfData = async (req, res) => {
    try {
        const {turf_id, requirement} = req.body;
        const turfProfile = await TurfProfile.findOne({turf_id});

        !turfProfile && res.status(404).json({error: "Turf profile not found"})

        const data = {information : turfProfile[requirement], status : turfProfile.status } || {error: "Invalid requirement"}
        res.status(200).json({data});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Internal server error"});
    }
};

const addGround = async (req, res) => {
    try {
        const {turf_id, grounds} = req.body;
        const groundsdata = JSON.parse(grounds);

        const result = await TurfProfile.findOneAndUpdate(
            {turf_id},
            {
                grounds: groundsdata,
            },
            {upsert: true, new: true}
        );

        res.json({
            message: "Ground data added successfully",
            updatedTurfProfile: result,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({error: error});
    }
};

const addAccount = async (req, res) => {
    try {
        const {turf_id, bank, bkash, nagad} = req.body;

        const accountData = {
            accounts: {
                bank: JSON.parse(bank),
                bkash: JSON.parse(bkash),
                nagad: JSON.parse(nagad),
            },
        };

        const updatedTurfProfile = await TurfProfile.findOneAndUpdate(
            {turf_id},
            {$set: accountData},
            {upsert: true, new: true}
        );

        res.json({
            message: "Account data saved successfully",
            updatedTurfProfile,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Internal server error"});
    }
};

const addTurfGallery = async (req, res) => {

    try {
        const {turf_id} = req.body;
        const image1Name = await uploadFile(req.files.image1, "image");
        const image2Name = await uploadFile(req.files.image2, "image");
        const image3Name = await uploadFile(req.files.image3, "image");
        const image4Name = await uploadFile(req.files.image4, "image");

        const imageData = [image1Name, image2Name, image3Name, image4Name]

        const updatedTurfProfile = await TurfProfile.findOneAndUpdate(
            {turf_id},
            {turf_gallery: imageData},
            {upsert: true, new: true}
        );

        res.json({
            message: "Gallary images saved successfully",
            updatedTurfProfile,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Internal server error"});
    }
};

const addFAQ = async (req, res) => {
    try {
        const {faq, turf_id} = req.body;
        const updatedTurfProfile = await TurfProfile.findOneAndUpdate(
            {turf_id},
            {status: "pending"},
            {faq: JSON.parse(faq)},
            {upsert: true, new: true}
        );

        res.json({
            message: "FAQ data added or updated successfully",
            updatedTurfProfile,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Internal server error"});
    }
};

const postAnnouncement = async (req, res) => {
    try {
        const {turf_id, text} = req.body;
        const imageName = await uploadFile(req.files.image, "image");

        const newAnnouncement = new Announcement({
            turf_id,
            text,
            image: imageName,
        });

        await newAnnouncement.save();

        res.status(201).json({message: "Announcement created successfully"});
    } catch (error) {
        console.error(error);
        res
            .status(200)
            .json({error: "An error occurred while creating the announcement"});
    }
};

const getAnnouncements = async (req, res) => {
    const { status } = req.body
    try {
        const announcements = await Announcement.find({status: status});
        res.status(200).json({announcements});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "An error occurred while fetching announcements"});
    }
};

module.exports = {
    registerTurf,
    loginTurf,
    addBasic,
    getTurfData,
    addGround,
    addAccount,
    addTurfGallery,
    addFAQ,
    postAnnouncement,
    getAnnouncements,
};
