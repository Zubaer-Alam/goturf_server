const path = require("path");
const { v4: uuidv4 } = require("uuid");

const publicDirectory = path.join(__dirname, "public");

const uploadImage = (req, res) => {
  if (!req.files || !req.files.img) {
    return res
      .status(400)
      .json({ error: "No files were uploaded or img is missing." });
  }
  try {
    const file = req.files.img;
    if (!file.mimetype) {
      console.error("File mimetype is undefined:");
      return res.status(400).json({
        error: "File mimetype is undefined. Cannot process the file.",
      });
    }

    const allowedFileTypes = ["image/jpeg", "image/png", "image/jpg"];

    const filename = uuidv4() + path.extname(file.name);

    // Use path.join to construct the file path
    const filePath = path.join(publicDirectory, "image", filename);

    file.mv(filePath, (err) => {
      if (err) {
        console.error("Error uploading file:", err);
        return res.status(500).json({ error: "File upload failed." });
      }
      console.log("File uploaded successfully:", filename);
      return res
        .status(200)
        .json({ message: "File uploaded successfully", filename });
    });
  } catch (err) {
    console.error("Error handling file upload:", err);
    return res
      .status(500)
      .json({ error: "Server error while handling file upload." });
  }
};

module.exports = { uploadImage };
