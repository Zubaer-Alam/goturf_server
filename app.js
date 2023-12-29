const express = require("express");
const app = express();
const cors = require("cors");
const fileUpload = require("express-fileupload");

const turfRoutes = require("./routes/turf.route");
const userRoutes = require("./routes/user.route");
const adminRoutes = require("./routes/admin.route");
const bookingRoutes = require("./routes/booking.route");
const tournamentRoutes = require("./routes/tournament.route")
const otpRoutes = require("./routes/otp.route");
const paymentGateway = require("./routes/paymentGateway.route");

const { uploadFile, recoverPassword } = require("./util");
var corsOptions = {
  origin: "*",
  optionsSuccessStatus: 200, // For legacy browser support
};
const mongoose = require("mongoose");

app.use(cors(corsOptions));
app.use(express.json());
app.use(fileUpload());

app.get("/", (req, res) => res.send("<h1>running</h1>"));

app.use("/turfs", turfRoutes);
app.use("/users", userRoutes);
app.use("/admin", adminRoutes);
app.use("/bookings", bookingRoutes);
app.use("/tournaments", tournamentRoutes);
app.use("/otp", otpRoutes);
app.use("/payment", paymentGateway);


app.post("/recoverPassword", recoverPassword);

app.post("/uploadSingleImage", async (req, res) => {
  const fileName = await uploadFile(req.files.img, "image");
  res.json({ fileName });
});

mongoose
  .connect("mongodb://zubaer:88888888@localhost:27017/goturf")
  .then(() => console.log("Database connected"));

// mongoose.connect('mongodb://zubaer:88888888@localhost:27017/goturf', {

//   driverOptions: {
//     timezone: 'Asia/Dhaka'
//   }
// })
//   .then(() => console.log('Database connected'));


app.listen(3000, () => console.log("Server running"));