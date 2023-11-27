const path = require("path");
const jwt = require("jsonwebtoken");
const User = require("./models/user/user.model");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const Turf = require("./models/turf/turfOwner.model");

const publicDirectory = path.join(__dirname, "public");


const createToken = (id) => {
  return jwt.sign({ id }, "appleisgoodforhealth", { expiresIn: "1d" });
};

const logout = (req, res) => res.clearCookie("jwt").status(200).end();

const uploadFile = async (file, destination) => {
  if (!file) return "";
  const filename = Date.now() + file.name;

  try {
    await file.mv(path.join(publicDirectory, destination, filename));
    console.log("File uploaded");
    return filename;
  } catch (err) {
    console.error("Error uploading file:", err);
    throw err;
  }
};


const recoverPassword = async (req, res) => {

  const { number, password, type } = req.body;

  if (!validator.isStrongPassword(password)) {
    res.status(200).json({ ok: false, message: "Weak Password" });
    return;
  }

  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);

  try {
    if (type === 'user') {
      await User.findOneAndUpdate(
        { number },
        { password: hashPassword }
      );
      res.status(200).json({
        ok: true,
        message: "Password retrieve successfully"
      });
    }
    else if (type === 'turfOwner') {
      await Turf.findOneAndUpdate(
        { "registration_data.contactNumber": number },
        { "registration_data.password": hashPassword }
      );
      res.status(200).json({
        ok: true,
        message: "Password retrieve successfully"
      });
    } else {
      throw new Error("Invalid user type");
    }

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



module.exports = { logout, createToken, uploadFile, recoverPassword };
