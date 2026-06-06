const mongoose = require("mongoose");

const MovieSchema = new mongoose.Schema({
  movieId: {
    type: Number,
    required: true,
    unique: true,
  },

  title: {
    type: String,
    required: true,
  },

  director: {
    type: String,
    required: true,
  },

  releaseYear: {
    type: Number,
    required: true,
    min: 1900,
  },

  genre: {
    type: String,
    required: true,
  },

  rating: {
    type: Number,
    required: true,
    min: 0,
    max: 10,
  },
});

module.exports = mongoose.model("Movie", MovieSchema);
