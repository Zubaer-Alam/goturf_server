const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const validator = require("validator");

const userSchema = new mongoose.Schema({
  user_id: {
    type: String
  },
  name: { type: String },
  number: {
    type: String,
    unique: true,
  },
  email: { type: String },
  address: { type: String },
  profileImage: String,
  DOB: { type: String },
  password: { type: String },
  fcm_token: {type:[String]}
});

userSchema.statics.register = async function (name, number, password) {
  let currentDate = new Date().toJSON().slice(0, 10);

  number = number.replace(/^\+88/, '');
  const user_id = currentDate.replace(/-/g, '') + number;

  if (!validator.isMobilePhone(number, "bn-BD")) throw Error("Invalid Number");
  if (!validator.isStrongPassword(password)) throw Error("Weak Password");

  const exists = await this.findOne({ number });

  if (exists) throw Error("Account already exists!");

  const salt = await bcrypt.genSalt(10);
  password = await bcrypt.hash(password, salt);

  await this.create({ user_id, name, number, password });
  return user_id;
};

userSchema.statics.login = async function (number, password) {
  number = number.replace(/^\+88/, '');

  const user = await this.findOne({ number });
  if (!user) throw Error("Incorrect Number");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw Error("Incorrect Password");

  return user.user_id;
};
 
userSchema.statics.changePassword = async function (user_id, currentPassword, newPassword) {
  const user = await this.findOne({ user_id });

  if (!user) throw new Error("User not found");

  const isMatch = await bcrypt.compare(currentPassword, user.password);

  if (!isMatch) throw new Error("Current password is incorrect");
  if (currentPassword === newPassword) throw Error("New Password cannot be identical to Current Password")
  if (!validator.isStrongPassword(newPassword)) throw new Error("Weak Password");

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(newPassword, salt);

  await user.save();
  return "Password changed successfully";
};

module.exports = mongoose.model("User", userSchema);
