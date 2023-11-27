const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema(
  {
    slotId: { type: String },
    startTime: { type: String },
    endTime: { type: String },
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema({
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
  },
  bookingMethod: { type: String },
});

module.exports = mongoose.model("booking", bookingSchema)