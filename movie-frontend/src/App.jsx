import { useEffect, useState } from "react";
import api from "./api";
import MovieForm from "./MovieForm";
import MovieList from "./MovieList";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const fetchMovies = async () => {
    try {
      setLoading(true);

      const response = await api.get("/");

      setMovies(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const deleteMovie = async (movieId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this movie?",
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/${movieId}`);

      alert("Movie deleted successfully!");

      fetchMovies();
    } catch (err) {
      console.error(err);
    }
  };

  const sortByRating = () => {
    const sorted = [...movies].sort((a, b) => b.rating - a.rating);

    setMovies(sorted);
  };

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Movie Manager</h1>

      <MovieForm
        refreshMovies={fetchMovies}
        selectedMovie={selectedMovie}
        setSelectedMovie={setSelectedMovie}
      />

      <div className="row mb-3">
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="Search movies by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <button className="btn btn-success w-100" onClick={sortByRating}>
            Sort By Rating
          </button>
        </div>
      </div>

      {loading && <div className="alert alert-info">Loading Movies...</div>}

      <MovieList
        movies={filteredMovies}
        editMovie={setSelectedMovie}
        deleteMovie={deleteMovie}
      />
    </div>
  );
}

export default App;
