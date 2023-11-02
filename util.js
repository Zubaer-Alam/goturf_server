const path = require("path");
const fs = require("fs");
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

const getFileByName = (fileName) => {
  const fileDirectory = path.join(publicDirectory, "images");

  const filePath = path.join(fileDirectory, fileName);

  if (fs.existsSync(filePath)) {
    const fileStream = fs.createReadStream(filePath);

    return fileStream;
  } else {
    throw new Error("File not found");
  }
};

module.exports = { logout, createToken, uploadFile, getFileByName };
