
import { Play } from "lucide-react";

function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-tag">NOW SHOWING</span>

        <h1>
          Experience Movies
          <br />
          Like Never Before
        </h1>

        <p>
          Discover amazing movies, explore new worlds
          and book your favourite cinema seats.
          Your next movie experience starts here.
        </p>

        <div className="hero-buttons">
          <a href="#movies" className="primary-btn">
            Book Ticket
          </a>

          <button className="trailer-btn">
            <span className="play-icon">
              <Play size={17} fill="currentColor" />
            </span>
            Watch Trailer
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
