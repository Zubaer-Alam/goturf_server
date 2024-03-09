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
const { sendSms } = require("./controllers/otp.controller");
const bookingModel = require("./models/booking.model");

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

setInterval(function () {
  const now = new Date();
  // sendSms("8801630490203", `Welcome to Goturf, The time is ${now} ss`);
  if (now.getMinutes() === 0 || now.getMinutes() === 35) {
    console.log("running a task every 30 minutes");
    // sendSms("8801630490203", `Welcome to Goturf, The time is ${now}`);
    sendRemainder();
  }
}, 50000);

sendRemainder = async () => {

  const currentDate = new Date();
  const currentDateString = currentDate.toISOString().split('T')[0];

  const threeHoursLater = new Date(currentDate.getTime() + 3 * 60 * 60 * 1000);
  const threeHoursLaterString = threeHoursLater.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const bookings = await bookingModel.aggregate([
    {
      $match: {
        bookingMethod: 'online',
        bookingDate: currentDateString,
        'slots.0.startTime': threeHoursLaterString
      }
    }
  ]).exec();

  bookings.map(async (booking) => {
    await sendSms(`88${booking.customerMobile}`,
      `Remainder:
Your booking is at ${booking.groundName} on ${booking.bookingDate} at ${booking.slots[0].startTime}`);
  });

};

app.post("/test", async (req, res) => {
  const currentDate = new Date();
  const currentDateString = currentDate.toISOString().split('T')[0];

  const threeHoursLater = new Date(currentDate.getTime() + 3 * 60 * 60 * 1000);
  const threeHoursLaterString = threeHoursLater.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const bookings = await bookingModel.aggregate([
    {
      $match: {
        bookingMethod: 'online',
        bookingDate: currentDateString,
        'slots.0.startTime': threeHoursLaterString
      }
    }
  ]).exec();

  bookings.map(async (booking) => {
    await sendSms(`88${booking.customerMobile}`, `Test Remainder:
    Your booking is at ${booking.groundName} on ${booking.bookingDate} at ${booking.slots[0].startTime}`);

  });

  res.json({ bookings, threeHoursLaterString });
});


app.listen(3000, () => console.log("Server running"));