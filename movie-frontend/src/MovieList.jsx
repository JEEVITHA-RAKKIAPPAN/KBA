function MovieList({ movies, editMovie, deleteMovie }) {
  return (
    <div className="card shadow-sm p-3">
      <h4 className="mb-3">Movie Collection</h4>

      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Director</th>
            <th>Year</th>
            <th>Genre</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {movies.map((movie) => (
            <tr key={movie.movieId}>
              <td>{movie.movieId}</td>
              <td>{movie.title}</td>
              <td>{movie.director}</td>
              <td>{movie.releaseYear}</td>
              <td>{movie.genre}</td>
              <td>{movie.rating}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editMovie(movie)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteMovie(movie.movieId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MovieList;
