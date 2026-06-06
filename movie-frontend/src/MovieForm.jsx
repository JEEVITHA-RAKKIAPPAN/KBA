import { useEffect, useState } from "react";
import api from "./api";

function MovieForm({ refreshMovies, selectedMovie, setSelectedMovie }) {
  const [movie, setMovie] = useState({
    movieId: "",
    title: "",
    director: "",
    releaseYear: "",
    genre: "",
    rating: "",
  });

  useEffect(() => {
    if (selectedMovie) {
      setMovie(selectedMovie);
    }
  }, [selectedMovie]);

  const handleChange = (e) => {
    setMovie({
      ...movie,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !movie.movieId ||
      !movie.title ||
      !movie.director ||
      !movie.releaseYear ||
      !movie.genre ||
      !movie.rating
    ) {
      alert("Please fill all fields");
      return;
    }

    if (movie.rating < 0 || movie.rating > 10) {
      alert("Rating must be between 0 and 10");
      return;
    }

    try {
      if (selectedMovie) {
        await api.put(`/${movie.movieId}`, movie);

        alert("Movie updated successfully!");
      } else {
        await api.post("/", movie);

        alert("Movie added successfully!");
      }

      setMovie({
        movieId: "",
        title: "",
        director: "",
        releaseYear: "",
        genre: "",
        rating: "",
      });

      setSelectedMovie(null);

      refreshMovies();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="card shadow-sm p-4 mb-4">
      <h4 className="mb-3">{selectedMovie ? "Edit Movie" : "Add Movie"}</h4>

      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-2">
            <input
              className="form-control"
              name="movieId"
              placeholder="Movie ID"
              value={movie.movieId}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              name="title"
              placeholder="Title"
              value={movie.title}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              name="director"
              placeholder="Director"
              value={movie.director}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-2">
            <input
              className="form-control"
              name="releaseYear"
              placeholder="Year"
              value={movie.releaseYear}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-2">
            <input
              className="form-control"
              name="genre"
              placeholder="Genre"
              value={movie.genre}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-2">
            <input
              className="form-control"
              name="rating"
              placeholder="Rating"
              value={movie.rating}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-2">
            <button
              type="submit"
              className={
                selectedMovie
                  ? "btn btn-warning w-100"
                  : "btn btn-primary w-100"
              }
            >
              {selectedMovie ? "Update Movie" : "Add Movie"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default MovieForm;
