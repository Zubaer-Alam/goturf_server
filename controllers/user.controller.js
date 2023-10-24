const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const createToken = (_id) => {
  return jwt.sign({ _id }, "appleisgoodforhealth", { expiresIn: "1d" });
};

// LOGIN
const loginUser = async (req, res) => {
  const { number, password } = req.body;
  try {
    const user = await User.login(number, password);
    const token = createToken(user._id);
    res.status(200).json({ username: user.username, number, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// SIGNUP
const registerUser = async (req, res) => {
  const { name, number, password } = req.body;
  try {
    const user = await User.signup(name, number, password);
    const token = createToken(user._id);
    res.status(200).json({ name, number, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { loginUser, registerUser };
