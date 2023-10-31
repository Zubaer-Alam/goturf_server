const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const fileUpload = require("express-fileupload");
const turfRoutes = require("./routes/turf.route");
const userRoutes = require("./routes/user.route");
const path = require("path");
const cors = require("cors");
const corsOptions = {
  origin: true,
  credentials: true,
};
const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");
const publicDirectory = path.join(__dirname, "public");

app.use(express.static(publicDirectory));
app.use("/image", express.static(path.join(publicDirectory, "image")));

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(fileUpload());

app.get("/", (req, res) => res.send("<h1>Hello</h1>"));
app.use("/turfs", turfRoutes);
app.use("/users", userRoutes);

mongoose
  .connect("mongodb://zubaer:88888888@184.94.215.101:27017/goturf")
  .then(() => console.log("Database connected"));

const uploadImage = (req, res) => {
  if (!req.files || !req.files.img) {
    return res
      .status(400)
      .json({ error: "No files were uploaded or img is missing." });
  }
  try {
    const file = req.files.img;
    if (!file.mimetype) {
      console.error("File mimetype is undefined:");
      return res.status(400).json({
        error: "File mimetype is undefined. Cannot process the file.",
      });
    }
    const allowedFileTypes = ["image/jpeg", "image/png", "image/jpg"];
    const filename = uuidv4() + path.extname(file.name);
    const filePath = path.join(publicDirectory, "image", filename);

    file.mv(filePath, (err) => {
      if (err) {
        console.error("Error uploading file:", err);
        return res.status(500).json({ error: "File upload failed." });
      }
      console.log("File uploaded successfully:", filename);
      return res
        .status(200)
        .json({ message: "File uploaded successfully", filename });
    });
  } catch (err) {
    console.error("Error handling file upload:", err);
    return res
      .status(500)
      .json({ error: "Server error while handling file upload." });
  }
};

app.post("/turfs/imageUpload", uploadImage);

app.listen(3000, () => console.log("server running"));
