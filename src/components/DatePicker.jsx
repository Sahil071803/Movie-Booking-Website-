
import { useState } from "react";
import { CalendarDays } from "lucide-react";

function DatePicker({ selectedDate, onDateChange }) {
  const [dates] = useState(() => {
    const today = new Date();

    return Array.from({ length: 5 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() + index);

      return {
        value: date.toISOString().slice(0, 10),
        day: date.toLocaleDateString("en-US", { weekday: "short" }),
        number: date.getDate(),
        month: date.toLocaleDateString("en-US", { month: "short" }),
      };
    });
  });

  return (
    <section className="show-date-section">
      <div className="showtime-heading">
        <div>
          <h2>Select Date</h2>
          <p>Choose your preferred movie date</p>
        </div>
        <CalendarDays size={25} />
      </div>

      <div className="show-date-list">
        {dates.map((date) => (
          <button
            key={date.value}
            className={`show-date-card ${
              selectedDate === date.value ? "active" : ""
            }`}
            onClick={() => onDateChange(date.value)}
          >
            <span>{date.day}</span>
            <strong>{date.number}</strong>
            <small>{date.month}</small>
          </button>
        ))}
      </div>
    </section>
  );
}

export default DatePicker;
