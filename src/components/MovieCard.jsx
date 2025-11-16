import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none", color: "black" }}>
      <div className="card h-100 shadow-sm">
        <img src={movie.posterURL} className="card-img-top" alt={movie.title} />
        <div className="card-body">
          <h5 className="card-title">{movie.title}</h5>
          <p className="card-text">⭐ {movie.rating}</p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
