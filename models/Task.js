const mongoose = require("mongoose");

const taskschema = mongoose.Schema({
    title:{type: String, required: true},
    description:{type: String},
    completed:{type: Boolean, default: false}
},{timestamps: true});

module.exports = mongoose.model("Task", taskschema);