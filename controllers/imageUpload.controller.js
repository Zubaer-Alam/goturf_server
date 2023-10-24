const multer = require('multer');

const storage = multer.diskStorage({
  destination: './images',
  filename: (req, file, cb) => {
    cb(null, file.originalname); 
  },
});

const upload = multer({ storage: storage });

const handleImageUpload = (req, res) => {
  upload.array('images', 3)(req, res, (err) => {
    if (err) {
      return res.status(500).json({ error: 'Error uploading images' });
    }
    const filenames = req.files.map((file) => file.originalname);
    res.json({ filenames });
  });
};

module.exports = {
  handleImageUpload,
};
