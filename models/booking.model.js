const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema(
  {
    slotId: { type: String },
    startTime: { type: String },
    endTime: { type: String },
  },
  { _id: false }
);

function generateRandomString(length) {
  const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

const bookingSchema = new mongoose.Schema({
  booking_id: { type: String, default: () => `${generateRandomString(4)}-${generateRandomString(4)}` },
  turf_id: { type: String },
  user_id: { type: String, default: 'Owner' },
  customerName: { type: String },
  customerMobile: { type: String },
  groundId: { type: String },
  groundName: { type: String },
  sportsType: { type: String },
  bookingDate: { type: String },
  slotType: { type: String },
  slotPrice: { type: String },
  slots: [slotSchema],
  payable: {
    discountType: { type: String },
    discountAmount: { type: String },
    subTotal: { type: String },
    grandTotal: { type: String },
    paidAmmount: { type: String },
    AdvanceAmmount: { type: String },
  },
  bookingMethod: { type: String },
},
  { timestamps: true }
);

module.exports = mongoose.model("booking", bookingSchema)