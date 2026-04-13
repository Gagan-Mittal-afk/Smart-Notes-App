// defines the structure of the Note document in MongoDB using Mongoose schema and model

const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  title: String,
  content: String,
}, { timestamps: true });

module.exports = mongoose.model("Note", noteSchema);