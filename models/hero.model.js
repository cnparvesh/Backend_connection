const mongoose = require('mongoose')


const heroSchema = mongoose.Schema({
    name: { type: String, require: true },
    city: { type: String, require: true }
}, {
    versionKey: false
});

const heroModel = mongoose.model("hero", heroSchema);

module.exports = {
    heroModel
};