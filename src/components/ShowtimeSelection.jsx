
import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Ticket } from "lucide-react";

import Navbar from "./Navbar";
import Footer from "./Footer";

import CinemaSelector from "./CinemaSelector";
import ShowtimeDatePicker from "./ShowtimeDatePicker";
import ShowtimeSlots from "./ShowtimeSlots";

import filmDatabase from "../data/filmDatabase";

import "../styles/showtimePage.css";

// Cinema information
const cinemaNames = {
  1: "PVR Cinemas - Trillium Mall",
  2: "INOX Cinemas - Empress Mall",
  3: "Cinepolis - Nagpur",
};

// Showtime information
const showtimeDetails = {
  1: "10:00 AM",
  2: "12:30 PM",
  3: "03:30 PM",
  4: "06:30 PM",
  5: "09:30 PM",
};

function ShowtimeSelection() {
  const { title } = useParams();
  const navigate = useNavigate();

  // Find selected movie
  const movie = filmDatabase.find(
    (film) =>
      film.title.toLowerCase() === title?.toLowerCase()
  );

  // Booking selections
  const [selectedCinema, setSelectedCinema] = useState(1);

  const [selectedDate, setSelectedDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );

  const [selectedShowtime, setSelectedShowtime] = useState(null);

  // Continue to Seat Selection
  const handleContinue = () => {
    if (!selectedShowtime) {
      alert("Please select a showtime first!");
      return;
    }

    navigate(`/seats/${encodeURIComponent(movie.title)}`, {
      state: {
        cinema: cinemaNames[selectedCinema],
        date: selectedDate,
        showtime: showtimeDetails[selectedShowtime],
        showtimeId: selectedShowtime,
      },
    });
  };

  // Movie not found
  if (!movie) {
    return (
      <div className="showtime-not-found">
        <h2>Movie Not Found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="showtime-page">
        <div className="showtime-container">

          {/* Back to Movie Details */}
          <Link
            to={`/movie/${encodeURIComponent(movie.title)}`}
            className="back-link"
          >
            <ArrowLeft size={18} />
            Back to Movie Details
          </Link>

          {/* Page Heading */}
          <div className="showtime-heading">
            <span className="section-tag">
              BOOK YOUR TICKETS
            </span>

            <h1>Select Your Showtime</h1>

            <p>
              Choose your cinema, date and preferred showtime.
            </p>
          </div>

          {/* Selected Movie */}
          <div className="selected-movie-card">
            <img
              src={movie.poster}
              alt={movie.title}
            />

            <div className="selected-movie-info">
              <h2>{movie.title}</h2>

              <p>{movie.genre.join(" • ")}</p>

              <span>
                {movie.duration} | {movie.certificate}
              </span>
            </div>
          </div>

          {/* Cinema Selection */}
          <CinemaSelector
            selectedCinema={selectedCinema}
            onSelect={setSelectedCinema}
          />

          {/* Date Selection */}
          <ShowtimeDatePicker
            selectedDate={selectedDate}
            onSelect={setSelectedDate}
          />

          {/* Showtime Selection */}
          <ShowtimeSlots
            selectedShowtime={selectedShowtime}
            onSelect={setSelectedShowtime}
          />

          {/* Continue Button */}
          <div className="showtime-continue">
            <button
              onClick={handleContinue}
              className="primary-btn"
            >
              <Ticket size={19} />
              Continue to Seat Selection
            </button>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default ShowtimeSelection;
