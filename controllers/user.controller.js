const User = require("../models/user/user.model");
const jwt = require("jsonwebtoken");

const createToken = (number) => {
  return jwt.sign({ number }, "appleisgoodforhealth", { expiresIn: "1d" });
};

// LOGIN
const loginUser = async (req, res) => {
  const { number, password } = req.body;
  try {
    const name = await User.login(number, password);
    const token = createToken(number);
    res.status(200).json({ name, number, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// REGISTER
const registerUser = async (req, res) => {
  const { name, number, password } = req.body;
  try {
    await User.register(name, number, password);
    const token = createToken(number);
    res.status(200).json({ name, number, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { loginUser, registerUser };
