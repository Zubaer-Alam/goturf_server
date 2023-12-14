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

function convertTo24Hour(time) {
  const [timePart, modifier] = time.split(' ');
  let [hours, minutes] = timePart.split(':');

  if (hours === '12') { hours = '00' }
  if (modifier === 'PM') { hours = parseInt(hours, 10) + 12 }

  return `${hours}:${minutes}`;
}

const bookingSchema = new mongoose.Schema({
  booking_id: { type: String, default: () => `${generateRandomString(4)}-${generateRandomString(4)}` },
  deletionStatus: { type: Boolean, default: false },
  turf_id: { type: String },
  user_id: { type: String, default: 'Owner' },
  customerName: { type: String },
  customerMobile: { type: String },
  deadline: { type: Date },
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

bookingSchema.pre('save', function (next) {
  const startTime24Hour = convertTo24Hour(this.slots[0].startTime);
  const deadlineDateTime = new Date(`${this.bookingDate}T${startTime24Hour}`);
  deadlineDateTime.setHours(deadlineDateTime.getHours() - 24);
  this.deadline = deadlineDateTime.toISOString();
  next();
});

module.exports = mongoose.model("booking", bookingSchema)