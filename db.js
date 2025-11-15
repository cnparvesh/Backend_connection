const mongoose = require('mongoose')
require('dotenv').config()

const connection = mongoose.connect(process.env.mongoURL);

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

//hero schema
const heroSchema = mongoose.Schema({
    name: { type: String, require: true },
    city: { type: String, require: true }
}, {
    versionKey: false
});

const heroModel = mongoose.model("hero", heroSchema);


module.exports = {
    connection,
    userModel,
    heroModel

}