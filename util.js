const jwt = require("jsonwebtoken");

const createToken = (id) => {
  return jwt.sign({ id }, "appleisgoodforhealth", { expiresIn: "1d" });
};

const logout = (req, res) => res.clearCookie("jwt").status(200).end();

module.exports = { logout, createToken };
