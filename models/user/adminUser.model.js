const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const validator = require("validator");

const adminUserSchema = new mongoose.Schema({
    user_id: {
        type: String
    },
    name: {type: String},
    number: {
        type: String,
        unique: true,
    },
    email: {type: String},
    address: {type: String},
    profileImage: String,
    role: {type: String},
    password: {type: String},
});

adminUserSchema.statics.register = async function (name, number, password) {
  let currentDate = new Date().toJSON().slice(0, 10);
  const user_id = currentDate.replace(/-/g, '') + number;

  number = number.replace(/^\+88/, '');

  if (!validator.isMobilePhone(number, "bn-BD")) {
    throw Error("Invalid Number");
  }
  if (!validator.isStrongPassword(password)) {
    throw Error("Weak Password");
  }
  const exists = await this.findOne({ number });
  if (exists) {
    throw Error("Account already exists!");
  }
  const salt = await bcrypt.genSalt(10);
  password = await bcrypt.hash(password, salt);

  const adminUser = await this.create({ user_id, name, number, password });
  return adminUser.user_id;
};

adminUserSchema.statics.login = async function (number, password) {
  number = number.replace(/^\+88/, '');

  const adminUser = await this.findOne({ number });
  if (!adminUser) {
    throw Error("Incorrect Number");
  }
  const match = await bcrypt.compare(password, adminUser.password);
  if (!match) {
    throw Error("Incorrect Password");
  }
  console.log(adminUser);
  return adminUser.user_id;
};

adminUserSchema.statics.changePassword = async function (user_id, currentPassword, newPassword) {
  const adminUser = await this.findOne({ user_id });

  if (!adminUser) {
    throw new Error("User not found");
  }

  const isMatch = await bcrypt.compare(currentPassword, adminUser.password);

  if (!isMatch) {
    throw new Error("Current password is incorrect");
  }

  const salt = await bcrypt.genSalt(10);
  adminUser.password = await bcrypt.hash(newPassword, salt);

  await adminUser.save();
  return "Password changed successfully";
};

module.exports = mongoose.model("adminUser", adminUserSchema);
