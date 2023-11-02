const {uploadFile} = require("../util");

const uploadImage = async (req, res) => {
const fileName = await uploadFile(req.files.img, "image");
 res.json({fileName})
};

module.exports = { uploadImage };
