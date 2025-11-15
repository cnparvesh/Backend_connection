const mongoose = require('mongoose')


//user Schema
const usuerSchema = mongoose.Schema({
    name: { type: String, require: true },
    age: { type: Number, require: true },
    isMarried: { type: Boolean, require: true },
    city: { type: String, require: true }
}, {
    versionKey: false
});

//user model
const userModel = mongoose.model("user", usuerSchema);

module.exports = {
    userModel
};