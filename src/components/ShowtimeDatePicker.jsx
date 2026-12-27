
import { CalendarDays } from "lucide-react";

function ShowtimeDatePicker({ selectedDate, onSelect }) {
  const dates = Array.from({ length: 5 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);

    return {
      value: date.toISOString().split("T")[0],
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      number: date.getDate(),
      month: date.toLocaleDateString("en-US", { month: "short" }),
    };
  });

  return (
    <section className="showtime-date-section">
      <h2>
        <CalendarDays size={21} />
        Select Date
      </h2>

      <div className="date-options">
        {dates.map((date) => (
          <button
            key={date.value}
            className={`date-option ${
              selectedDate === date.value ? "active" : ""
            }`}
            onClick={() => onSelect(date.value)}
          >
            <span>{date.day}</span>
            <strong>{date.number}</strong>
            <span>{date.month}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default ShowtimeDatePicker;
