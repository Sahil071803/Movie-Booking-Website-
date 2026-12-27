
import { MapPin, ChevronDown } from "lucide-react";

const cinemas = [
  {
    id: 1,
    name: "PVR Cinemas",
    location: "Trillium Mall",
  },
  {
    id: 2,
    name: "INOX Cinemas",
    location: "Empress Mall",
  },
  {
    id: 3,
    name: "Cinepolis",
    location: "Nagpur",
  },
];

function CinemaSelector({ selectedCinema, onSelect }) {
  return (
    <section className="cinema-selector">
      <h2>Select Cinema</h2>
      <p>Choose your preferred cinema location.</p>

      <div className="cinema-list">
        {cinemas.map((cinema) => (
          <button
            key={cinema.id}
            className={`cinema-card ${
              selectedCinema === cinema.id ? "active" : ""
            }`}
            onClick={() => onSelect(cinema.id)}
          >
            <MapPin size={22} />

            <div>
              <h3>{cinema.name}</h3>
              <p>{cinema.location}</p>
            </div>

            <ChevronDown size={18} />
          </button>
        ))}
      </div>
    </section>
  );
}

export default CinemaSelector;
