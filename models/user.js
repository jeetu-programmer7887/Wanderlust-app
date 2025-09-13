const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
});

userSchema.plugin(passportLocalMongoose);//implements automatically username, hashing, salting, hashPassword also
//It also adds some methods for authentication, resetAttempts([cb]), etc

module.exports = mongoose.model('User', userSchema);