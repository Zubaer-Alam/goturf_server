const path = require("path");
const publicDirectory = path.join(__dirname, "public");
const jwt = require("jsonwebtoken");

const createToken = (id) => {
  return jwt.sign({ id }, "appleisgoodforhealth", { expiresIn: "1d" });
};

const logout = (req, res) => res.clearCookie("jwt").status(200).end();

const uploadFile = async (file, destination) => {
  if (file) {
    const filename = Date.now() + file.name;
    file.mv(path.join(publicDirectory, destination, filename), (err) => {
      if (err) {
        return err;
      }
      console.log("File uploaded");
    });
    return filename;
  }
  return "";
};

module.exports = { logout, createToken, uploadFile };
