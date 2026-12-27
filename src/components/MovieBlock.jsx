
import { Star, Clock, Ticket } from "lucide-react";
import { Link } from "react-router-dom";

function MovieBlock({ movie }) {
  return (
    <div className="movie-block">
      <Link
        to={`/movie/${encodeURIComponent(movie.title)}`}
        className="movie-card-link"
      >
        <div className="poster-wrapper">
          <img
            src={movie.poster}
            alt={movie.title}
            loading="lazy"
          />

          <span className="rating">
            <Star size={14} fill="currentColor" />
            {movie.rating}
          </span>
        </div>

        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p>{movie.genre}</p>

          <div className="movie-meta">
            <span>
              <Clock size={13} />
              {movie.duration}
            </span>
          </div>
        </div>
      </Link>

      <Link
        to={`/movie/${encodeURIComponent(movie.title)}`}
        className="card-book-btn"
      >
        <Ticket size={15} />
        View Details
      </Link>
    </div>
  );
}

export default MovieBlock;
