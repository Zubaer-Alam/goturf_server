const express = require("express");
const app = express();
const cors = require("cors");
const fileUpload = require("express-fileupload");
const turfRoutes = require("./routes/turf.route");
const userRoutes = require("./routes/user.route");
const adminUserRoutes = require("./routes/adminUser.route");
const bookingRoutes = require("./routes/booking.route");
const {uploadFile} = require("./util");
const otpRoutes = require("./routes/otp.route");
const corsOptions = {
    origin: true,
};
const mongoose = require("mongoose");

app.use(cors(corsOptions));
app.use(express.json());
app.use(fileUpload());

app.get("/", (req, res) => res.send("<h1>someone is running hi bro</h1>"));

app.use("/turfs", turfRoutes);
app.use("/users", userRoutes);
app.use("/adminUsers", adminUserRoutes);
app.use("/bookings", bookingRoutes);
app.use("/otp", otpRoutes);

app.post("/uploadSingleImage", async (req, res) => {
  const fileName = await uploadFile(req.files.img, "image");
  res.json({ fileName });
});



mongoose
    .connect("mongodb://zubaer:88888888@184.94.215.101:27017/goturf")
    .then(() => console.log("Database connected"));

app.listen(3000, () => console.log("Server running"));

