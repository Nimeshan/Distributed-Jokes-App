const mongoose = require("mongoose");

mongoose.connect("mongodb://mongo:27017/jokes");

const jokeSchema = new mongoose.Schema({
  type: String,
  setup: String,
  punchline: String,
});

module.exports = mongoose.model("Joke", jokeSchema);