
import {
  Sword,
  Laugh,
  Heart,
  Ghost,
  Rocket,
  Drama,
} from "lucide-react";

const genres = [
  { name: "Action", icon: Sword },
  { name: "Comedy", icon: Laugh },
  { name: "Romance", icon: Heart },
  { name: "Horror", icon: Ghost },
  { name: "Sci-Fi", icon: Rocket },
  { name: "Drama", icon: Drama },
];

function GenreSection() {
  return (
    <section className="genre-section" id="genres">
      <div className="section-heading">
        <div>
          <h2>Explore Genres</h2>
          <p>Find movies based on your mood</p>
        </div>
      </div>

      <div className="genre-grid">
        {genres.map((genre) => {
          const Icon = genre.icon;

          return (
            <div className="genre-card" key={genre.name}>
              <Icon size={28} />
              <h3>{genre.name}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default GenreSection;
