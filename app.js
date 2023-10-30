const express = require("express");
const app = express();
const turfRoutes = require("./routes/turf.route");
const userRoutes = require("./routes/user.route");
const cookieParser = require("cookie-parser");

const cors = require("cors");
const corsOptions = {
  origin: true,
  credentials: true,
};
const mongoose = require("mongoose");

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());

app.get("/", (req, res) => res.send("<h1>Hello</h1>"));

app.use("/turfs", turfRoutes);
app.use("/users", userRoutes);

mongoose
  .connect("mongodb://zubaer:88888888@184.94.215.101:27017/goturf")
  .then(() => console.log("Database connected"));

app.listen(3000, () => console.log("server running"));
