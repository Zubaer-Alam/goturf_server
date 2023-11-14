const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const axios = require('axios');
    
    
    async function sendSms(apiKey, senderId, phoneNumbers, message) {
      const apiUrl = 'http://bulksmsbd.net/api/smsapi';
      const params = new URLSearchParams({
        api_key: apiKey,
        number: phoneNumbers,
        senderid: senderId,
        message: message
      });

      try {
        const response = await axios.post(`${apiUrl}?${params.toString()}`);
        return response.data;
      } catch (error) {
        throw new Error('Error sending SMS: ' + error.message);
      }
    }
    
    
    
    
  const sendOtp = async (req, res) => {
  const mobile = req.body.mobile;
  try {
    const num = Math.floor(1000 + Math.random() * 9000);
    const otp = `${num}`; // OTP should be a plain string, not hashed

    
    const hashedOtp = bcrypt.hashSync(otp, 10); 

    const apiKey = 'BsAPCwnTaG0jYyPWqLz5'; 
    const senderId = '8809617613425'; 
    const phoneNumbers = `88${mobile}`;
    const message = `Welcome to Goturf, your OTP is ${otp}`;

    // Sending SMS using the 'sendSms' function
    sendSms(apiKey, senderId, phoneNumbers, message)
      .then((response) => {
        console.log('SMS sent successfully:', response);
        res.status(200).json({ message: hashedOtp }); 
      })
      .catch((error) => {
        console.error('Error sending SMS:', error.message);
        res.status(500).json({ error: 'Error sending SMS' });
      });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: `${err}` });
  }
};
    
    
const verifyOtp = async (req, res) => {
  const secretOtp = req.body.secretOtp; // Hashed OTP from the database or storage
  const enteredOtp = req.body.enteredOtp; // Plain OTP entered by the user

  try {
    // Comparing the entered plain OTP with the stored hashed OTP
    const comp = bcrypt.compareSync(enteredOtp, secretOtp);

    if (comp) {
      res.status(200).json({ message: true });
    } else {
      res.status(200).json({ message: false });
    }
  } catch (err) {
    console.error('Error verifying OTP:', err);
    res.status(500).json({ error: `${err}` });
  }
};



module.exports = {
    sendOtp,
    verifyOtp,
};
