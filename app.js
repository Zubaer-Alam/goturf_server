const express = require("express");
const app = express();
const cors = require("cors");
const fileUpload = require("express-fileupload");
const turfRoutes = require("./routes/turf.route");
const userRoutes = require("./routes/user.route");
const bookingRoutes = require("./routes/booking.route");
const {uploadImage} = require("./controllers/imageUpload.controller");

const corsOptions = {
    origin: true,
};
const mongoose = require("mongoose");

app.use(cors(corsOptions));
app.use(express.json());
app.use(fileUpload());

app.get("/", (req, res) => res.send("<h1>server running</h1>"));

app.use("/turfs", turfRoutes);
app.use("/users", userRoutes);
app.use("/bookings", bookingRoutes);

app.post("/uploadSingleImage", uploadImage)

mongoose
    .connect("mongodb://zubaer:88888888@184.94.215.101:27017/goturf")
    .then(() => console.log("Database connected"));

app.listen(3000, () => console.log("Server running"));
