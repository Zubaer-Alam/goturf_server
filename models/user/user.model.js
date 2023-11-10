const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const validator = require("validator");

const userSchema = new mongoose.Schema({
    user_id: {
        type: Number,
        unique: true,
    },
    name: {type: String},
    number: {
        type: Number,
        unique: true,
    },
    email: {type: String},
    address: {type: String},
    profileImage: String,
    DOB: {type: String},
    password: {type: String},
});

//Static register
userSchema.statics.register = async function (name, number, password) {
  let currentDate = new Date().toJSON().slice(0, 10);
  const user_id = currentDate.replace(/-/g, '') + number;
    if (!validator.isMobilePhone(number, "bn-BD")) {
        throw Error("Invalid Number");
    }
    if (!validator.isStrongPassword(password)) {
        throw Error("Weak Password");
    }
    const exists = await this.findOne({number});
    if (exists) {
        throw Error("Account already exists!");
    }
    const salt = await bcrypt.genSalt(10);
    password = await bcrypt.hash(password, salt);

    const user = await this.create({user_id, name, number, password});
    return user_id;
};

//static login method
userSchema.statics.login = async function (number, password) {
    const user = await this.findOne({number});
    if (!user) {
        throw Error("Incorrect Number");
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        throw Error("Incorrect Password");
    }
    console.log(user)
    return user.user_id;
};

userSchema.statics.changePassword = async function (number, currentPassword, newPassword) {
  const user = await this.findOne({ number });

  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);

  if (!isMatch) {
    throw new Error("Current password is incorrect");
  }

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(newPassword, salt);

  await user.save();
  return "Password changed successfully";
};

module.exports = mongoose.model("User", userSchema);
