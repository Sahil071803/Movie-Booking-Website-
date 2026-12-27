
import MovieBlock from "./MovieBlock";

function MovieSection({ title, movieList, id }) {
  return (
    <section className="movie-section" id={id}>
      <div className="section-heading">
        <div>
          <h2>{title}</h2>
          <p>Discover movies worth watching</p>
        </div>

        <a href="#movies">View All →</a>
      </div>

      <div className="movie-grid">
        {movieList && movieList.length > 0 ? (
          movieList.map((movie) => (
            <MovieBlock key={movie.id} movie={movie} />
          ))
        ) : (
          <p>No movies available right now.</p>
        )}
      </div>
    </section>
  );
}

export default MovieSection;
