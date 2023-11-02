const path = require("path");
const jwt = require("jsonwebtoken");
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

module.exports = { logout, createToken, uploadFile };
