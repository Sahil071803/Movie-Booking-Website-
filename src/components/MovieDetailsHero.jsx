
import { Star, Play, Ticket, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

function MovieDetailsHero({ movie }) {
  if (!movie) {
    return null;
  }

  return (
    <section
      className="details-hero"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            #100e1d 5%,
            rgba(16,14,29,.85) 45%,
            rgba(16,14,29,.25)
          ),
          linear-gradient(
            0deg,
            #100e1d,
            transparent 45%
          ),
          url(${movie.backdrop})
        `,
      }}
    >
      <div className="details-hero-content">

        {/* Back Navigation */}
        <Link to="/" className="back-link">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="details-hero-info">

          {/* Movie Label */}
          <span className="movie-label">
            NOW SHOWING
          </span>

          {/* Movie Title */}
          <h1>{movie.title}</h1>

          {/* Movie Information */}
          <div className="hero-movie-meta">
            <span>
              <Star size={17} fill="currentColor" />
              {movie.rating}/10
            </span>

            <span>{movie.duration}</span>
            <span>{movie.certificate}</span>
            <span>{movie.releaseDate}</span>
          </div>

          {/* Movie Genres */}
          <div className="hero-genres">
            {movie.genre.map((genre) => (
              <span key={genre}>
                {genre}
              </span>
            ))}
          </div>

          {/* Movie Description */}
          <p className="hero-description">
            {movie.description}
          </p>

          {/* Action Buttons */}
          <div className="hero-buttons">

            <a
              href="#trailer"
              className="trailer-btn"
            >
              <Play size={18} />
              Watch Trailer
            </a>

            <Link
              to={`/showtime/${encodeURIComponent(movie.title)}`}
              className="details-book-btn"
            >
              <Ticket size={18} />
              Book Tickets
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}

export default MovieDetailsHero;
