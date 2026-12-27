
import { useParams, Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MovieDetailsHero from "../components/MovieDetailsHero";
import MovieInfo from "../components/MovieInfo";
import CastSection from "../components/CastSection";
import TrailerSection from "../components/TrailerSection";

import filmDatabase from "../data/filmDatabase";
import "../styles/movieDetails.css";

function MovieDetails() {
  const { title } = useParams();

  const movie = filmDatabase.find(
    (film) => film.title.toLowerCase() === title.toLowerCase()
  );

  if (!movie) {
    return (
      <div className="movie-not-found">
        <h1>Movie Not Found</h1>
        <p>Sorry, we couldn't find this movie.</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="movie-details-page">
        <MovieDetailsHero movie={movie} />

        <div className="details-content">
          <MovieInfo movie={movie} />
          <CastSection cast={movie.cast} />
          <TrailerSection trailer={movie.trailer} />
        </div>
      </main>

      <Footer />
    </>
  );
}

export default MovieDetails;
