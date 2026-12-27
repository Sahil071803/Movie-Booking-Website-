
import { useState } from "react";

function DateSelector() {
  const dates = [
    { day: "Today", date: "20 Dec" },
    { day: "Tomorrow", date: "21 Dec" },
    { day: "Monday", date: "22 Dec" },
    { day: "Tuesday", date: "23 Dec" },
    { day: "Wednesday", date: "24 Dec" },
  ];

  const [selectedDate, setSelectedDate] = useState(0);

  return (
    <section className="date-section">
      <div className="date-header">
        <h2>Select Movie Date</h2>
        <span>Choose your preferred date</span>
      </div>

      <div className="date-list">
        {dates.map((item, index) => (
          <button
            key={item.date}
            className={`date-item ${
              selectedDate === index ? "selected" : ""
            }`}
            onClick={() => setSelectedDate(index)}
          >
            <span>{item.day}</span>
            <small>{item.date}</small>
          </button>
        ))}
      </div>
    </section>
  );
}

export default DateSelector;
