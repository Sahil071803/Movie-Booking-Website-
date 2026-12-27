
import { PlayCircle } from "lucide-react";

function TrailerSection({ trailer }) {
  return (
    <section className="trailer-section" id="trailer">
      <div className="details-section-heading">
        <h2>Official Trailer</h2>
        <p>Watch the preview before booking your tickets.</p>
      </div>

      <div className="trailer-container">
        <iframe
          src={trailer}
          title="Movie Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </section>
  );
}

export default TrailerSection;
