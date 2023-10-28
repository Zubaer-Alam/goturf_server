module.exports = (req, res) => {
    const { img } = req.body;

    if (!req.files || !req.files.img) {
      return res.status(300).json({ error: 'No files were uploaded or img1 is missing.' });
    }

    try {
      const file = req.files.img;
      if (!file.mimetype) {
        console.error('File mimetype is undefined:');
        return res.status(450).json({ error: 'File mimetype is undefined. Cannot process the file.' });
      }

      const allowedFileTypes = ['image/jpeg', 'image/png', 'image/jpg']; 

      const filename = uuidv4() + file.name;

      file.mv('/home/aromohealth/public_html/image/' + filename, (err) => {
        if (err) {
          console.error('Error uploading file:', err);
          return res.status(500).json({ error: 'File upload failed.' });
        }

        console.log('File uploaded successfully:', filename);
        return res.status(200).json({ message: 'File uploaded successfully', filename });
      });
    } catch (err) {
      console.error('Error handling file upload:', err);
      return res.status(500).json({ error: 'Server error while handling file upload.' });
    }
  }