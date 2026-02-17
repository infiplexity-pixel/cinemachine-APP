import React, { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

function MovieList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    api.get("/movies").then((res) => setMovies(res.data));
  }, []);

  return (
    <div>
      <h2>Movies</h2>
      <Link to="/add">Add Movie</Link>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link to={`/movie/${movie.id}`}>{movie.title}</Link> ({movie.releaseYear})
          </li>
        ))}
      </ul>
    </div>
  );
}
export default MovieList;