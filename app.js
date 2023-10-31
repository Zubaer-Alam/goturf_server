const express = require("express");
const app = express();
const path = require("path");
const cors = require("cors");
const fileUpload = require("express-fileupload");
const turfRoutes = require("./routes/turf.route");
const userRoutes = require("./routes/user.route");
const TurfProfile = require("./models/turf/turfProfile.model");
const corsOptions = {
  origin: true,
};
const mongoose = require("mongoose");

const publicDirectory = path.join(__dirname, "public");
app.use(express.static(publicDirectory));
app.use("/image", express.static(path.join(publicDirectory, "image")));

app.use(cors(corsOptions));
app.use(express.json());
app.use(fileUpload());

app.get("/", (req, res) => res.send("<h1>Hello</h1>"));
app.use("/turfs", turfRoutes);
app.use("/users", userRoutes);

mongoose
  .connect("mongodb://zubaer:88888888@localhost:27017/goturf")
  .then(() => console.log("Database connected"));

const uploadFile = async (file, destination) => {
  if (file) {
    const filename = Date.now() + file.name;
    file.mv(path.join(publicDirectory, destination, filename), (err) => {
      if (err) {
        return err;
      }
      console.log("File uploaded");
    });
    return filename;
  }
  return "";
};

const uploadBasicInfo = async (req, res) => {
  try {
    const { turf_id, basic } = req.body;
    const basicInfo = JSON.parse(basic);

    const ownerNIDFilename = await uploadFile(req.files.imagesNID, "image");
    const licenseFilename = await uploadFile(req.files.imagesLicence, "image");

    const basicInfoData = {
      location: basicInfo.location,
      about: basicInfo.aboutTurf,
      owner_name: basicInfo.ownerName,
      owner_nid: ownerNIDFilename,
      license: licenseFilename,
      facilities: basicInfo.facilities,
    };

    let turfProfile = await TurfProfile.findOne({ turf_id });

    if (!turfProfile) {
      turfProfile = new TurfProfile({
        turf_id,
        status: "draft",
        basic: basicInfoData,
      });
    } else {
      turfProfile.basic = basicInfoData;
      turfProfile.status = "draft";
    }

    await turfProfile.save();

    res.json({ message: "Basic info saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

app.post("/addBasicInfo", uploadBasicInfo);

app.listen(3000, () => console.log("Server running"));
