const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const validator = require("validator");

const userSchema = new mongoose.Schema({
    name: {type: String},
    number: {
        type: Number,
        unique: true,
    },
    email: {type: String, unique: true},
    address: {type: String},
    DOB: {type: String},
    password: {type: String},
});

//Static register
userSchema.statics.register = async function (name, number, password) {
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

    const user = await this.create({name, number, password});
    return user;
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
    return user.name;
};

module.exports = mongoose.model("User", userSchema);
