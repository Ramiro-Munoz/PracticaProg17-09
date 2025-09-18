import { useState, useEffect } from "react";

const MovieList = ({ search }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://ghibliapi.vercel.app/films")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="loading">Cargando películas...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <ul className="movie-list">
      {filteredMovies.length > 0 ? (
        filteredMovies.map((movie) => (
          <li key={movie.id} className="movie-item">
            <h3>{movie.title}</h3>
            <p className="meta">{movie.release_date}</p>
            <p className="meta">{movie.director}</p>
            <img
              src={movie.image}
              alt={movie.title}
              className="movie-image"
              style={{ width: "100px", height: "auto", borderRadius: "5px" }}
            />
          </li>
        ))
      ) : (
        <li className="no-results">No se encontraron películas.</li>
      )}
    </ul>
  );
};

export default MovieList;
