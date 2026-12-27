
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import DateSelector from "../components/DateSelector";
import MovieSection from "../components/MovieSection";
import GenreSection from "../components/GenreSection";
import Footer from "../components/Footer";

import { movies, kidsMovies } from "../data/movies";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero and Date Selection */}
        <div className="home-container" id="home">
          <HeroSection />
          <DateSelector />
        </div>

        {/* Movie Sections */}
        <div className="home-content" id="movies">

          <MovieSection
            title="Now Showing"
            movieList={movies}
            id="now-showing"
          />

          <MovieSection
            title="Movies For Kids"
            movieList={kidsMovies}
            id="kids"
          />

          <GenreSection />

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Home;
