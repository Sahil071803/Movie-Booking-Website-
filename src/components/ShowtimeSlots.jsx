
import { Clock } from "lucide-react";

const showtimes = [
  { id: 1, time: "10:00 AM", price: 180, type: "2D" },
  { id: 2, time: "12:30 PM", price: 200, type: "2D" },
  { id: 3, time: "03:30 PM", price: 220, type: "2D" },
  { id: 4, time: "06:30 PM", price: 250, type: "2D" },
  { id: 5, time: "09:30 PM", price: 250, type: "2D" },
];

function ShowtimeSlots({ selectedShowtime, onSelect }) {
  return (
    <section className="showtime-slots-section">
      <h2>
        <Clock size={21} />
        Available Showtimes
      </h2>

      <p>Select a showtime to continue.</p>

      <div className="showtime-grid">
        {showtimes.map((show) => (
          <button
            key={show.id}
            className={`showtime-card ${
              selectedShowtime === show.id ? "active" : ""
            }`}
            onClick={() => onSelect(show.id)}
          >
            <strong>{show.time}</strong>
            <span>{show.type}</span>
            <small>₹{show.price}</small>
          </button>
        ))}
      </div>
    </section>
  );
}

export default ShowtimeSlots;
