
import { CalendarDays, Clock, Languages, Clapperboard, Star } from "lucide-react";

function MovieInfo({ movie }) {
  return (
    <section className="movie-info-section">
      <div className="details-section-heading">
        <h2>Movie Overview</h2>
        <p>Everything you need to know about this movie.</p>
      </div>

      <div className="movie-info-layout">
        <img
          className="details-poster"
          src={movie.poster}
          alt={movie.title}
        />

        <div className="movie-info-content">
          <h2>{movie.title}</h2>
          <p className="movie-overview">{movie.description}</p>

          <div className="info-grid">
            <div className="info-item">
              <CalendarDays />
              <div>
                <span>Release Date</span>
                <strong>{movie.releaseDate}</strong>
              </div>
            </div>

            <div className="info-item">
              <Clock />
              <div>
                <span>Duration</span>
                <strong>{movie.duration}</strong>
              </div>
            </div>

            <div className="info-item">
              <Languages />
              <div>
                <span>Language</span>
                <strong>{movie.language}</strong>
              </div>
            </div>

            <div className="info-item">
              <Clapperboard />
              <div>
                <span>Director</span>
                <strong>{movie.director}</strong>
              </div>
            </div>

            <div className="info-item">
              <Star />
              <div>
                <span>Rating</span>
                <strong>{movie.rating}/10</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MovieInfo;
