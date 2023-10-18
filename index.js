const express = require("express");
const app = express();
const turfRoutes = require("./routes/turf.route");

const cors = require("cors");
var corsOptions = {
  origin: "*",
  OptionsSuccessStatus: 200,
};

const mongoose = require("mongoose");
app.use(cors(corsOptions));
app.use(express.json());

app.use("/turfs", turfRoutes);

mongoose
  .connect("mongodb://localhost:1000/goTurf")
  .then(() => console.log("Database connected"));

app.listen(3000, () => console.log("Server Running"));
