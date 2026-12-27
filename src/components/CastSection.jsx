
import { UserRound } from "lucide-react";

function CastSection({ cast }) {
  return (
    <section className="cast-section">
      <div className="details-section-heading">
        <h2>Cast & Crew</h2>
        <p>Meet the people behind the movie.</p>
      </div>

      <div className="cast-grid">
        {cast.map((person) => (
          <div className="cast-card" key={person.name}>
            <div className="cast-avatar">
              <UserRound size={38} />
            </div>

            <h3>{person.name}</h3>
            <p>{person.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CastSection;
