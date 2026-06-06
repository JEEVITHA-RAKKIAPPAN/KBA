const express = require("express");
const router = express.Router();

const Movie = require("../models/movie");

/*
CREATE
POST /movies
*/
router.post("/", async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json(err);
  }
});

/*
READ ALL
GET /movies
*/
router.get("/", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json(err);
  }
});

/*
UPDATE
PUT /movies/:movieId
*/
router.put("/:movieId", async (req, res) => {
  try {
    const movie = await Movie.findOneAndUpdate(
      { movieId: req.params.movieId },
      req.body,
      { new: true },
    );

    res.json(movie);
  } catch (err) {
    res.status(500).json(err);
  }
});

/*
DELETE
DELETE /movies/:movieId
*/
router.delete("/:movieId", async (req, res) => {
  try {
    await Movie.findOneAndDelete({
      movieId: req.params.movieId,
    });

    res.json({
      message: "Movie deleted",
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
