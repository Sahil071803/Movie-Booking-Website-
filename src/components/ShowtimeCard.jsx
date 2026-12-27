
import { MapPin, Clock, Ticket } from "lucide-react";

function ShowtimeCard({ cinema, selectedShow, onSelectShow }) {
  return (
    <div className="cinema-card">
      <div className="cinema-details">
        <div>
          <h3>{cinema.cinema}</h3>
          <p>
            <MapPin size={14} />
            {cinema.location}
          </p>
        </div>

        <span className="cinema-format">{cinema.format}</span>
      </div>

      <div className="showtime-slots">
        {cinema.showtimes.map((show) => (
          <button
            key={show.id}
            onClick={() => onSelectShow(cinema, show)}
            className={`showtime-slot ${
              selectedShow?.show.id === show.id ? "selected" : ""
            }`}
          >
            <span>
              <Clock size={13} />
              {show.time}
            </span>

            <strong>₹{show.price}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}

export default ShowtimeCard;
