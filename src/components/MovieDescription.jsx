import { useParams, Link } from "react-router-dom";
import { movies } from "../moviesData";

function MovieDescription() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  return (
    <div className="container mt-5">
      <h1>{movie.title}</h1>
      <img src={movie.posterURL} alt={movie.title} className="img-fluid mb-3" />

      <h3>Description</h3>
      <p>{movie.description}</p>

      <h3>Bande-annonce</h3>
      <div className="embed-responsive embed-responsive-16by9 mb-3">
        <iframe
          className="embed-responsive-item"
          src={movie.trailer}
          title="YouTube trailer"
          allowFullScreen
        ></iframe>
      </div>

      <Link to="/">
        <button className="btn btn-primary">Retour à l'accueil</button>
      </Link>
    </div>
  );
}

export default MovieDescription;
