import "../css/MovieCard.css";
import { UseMovieContext } from "../contexts/MovieContext";

function MovieCard({ movie }) {
  const { Isfavorite, removefavorites, addtofavorites } = UseMovieContext();
  const favorite = Isfavorite(movie.id);

  function OnfavoriteClick(e) {
    e.preventDefault();
    if (favorite) removefavorites(movie.id);
    else addtofavorites(movie);
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        {/* ❤️ ALWAYS VISIBLE */}
        <button
          className={`favorite-btn ${favorite ? "active" : ""}`}
          onClick={OnfavoriteClick}
        >
          {favorite ? "❤️" : "🤍"}
        </button>

        {/* overlay ONLY for hover */}
        <div className="movie-overlay"></div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date}</p>
      </div>
    </div>
  );
}

export default MovieCard;
