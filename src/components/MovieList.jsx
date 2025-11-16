import MovieCard from "./MovieCard";
import { movies } from "../moviesData";

function MovieList() {
  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center">Movie App</h1>
      <div className="row">
        {movies.map((movie) => (
          <div className="col-md-4 mb-4" key={movie.id}>
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;
