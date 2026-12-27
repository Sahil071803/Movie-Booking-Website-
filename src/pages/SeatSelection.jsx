
import { useState } from "react";

import {
  useLocation,
  useParams,
  useNavigate,
  Link,
} from "react-router-dom";

import {
  ArrowLeft,
  Ticket,
  Armchair,
  Monitor,
  Box,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import CinemaHall3D from "../components/3D/CinemaHall3D";

import filmDatabase from "../data/filmDatabase";

import "../styles/seatSelection.css";

// Seat configuration
const seatRows = [
  { row: "A", category: "Silver", price: 180 },
  { row: "B", category: "Silver", price: 180 },
  { row: "C", category: "Gold", price: 250 },
  { row: "D", category: "Gold", price: 250 },
  { row: "E", category: "Gold", price: 250 },
  { row: "F", category: "Premium", price: 350 },
  { row: "G", category: "Premium", price: 350 },
];

const seatsPerRow = 10;

// Sample booked seats
const bookedSeats = [
  "A3",
  "A4",
  "B6",
  "C2",
  "C8",
  "D5",
  "E7",
  "F3",
];

// Display showtime as string or object
function getShowtimeLabel(showtime) {
  if (!showtime) return "Not selected";

  if (typeof showtime === "string") {
    return showtime;
  }

  return (
    showtime.time ||
    showtime.label ||
    showtime.name ||
    "Selected"
  );
}

function SeatSelection() {
  const { title } = useParams();

  const location = useLocation();

  const navigate = useNavigate();

  // Booking details received from ShowtimeSelection
  const bookingDetails = location.state || {};

  // Find selected movie
  const movie = filmDatabase.find(
    (film) =>
      film.title.toLowerCase() ===
      decodeURIComponent(title || "").toLowerCase()
  );

  // Selected seats
  const [selectedSeats, setSelectedSeats] = useState([]);

  // View mode: 2D or 3D
  const [viewMode, setViewMode] = useState("2D");

  // Movie not found
  if (!movie) {
    return (
      <div className="seat-not-found">
        <h2>Movie Not Found</h2>

        <Link to="/">
          Back to Home
        </Link>
      </div>
    );
  }

  // Get category and price
  const getSeatDetails = (seatId) => {
    const row = seatId.charAt(0);

    return seatRows.find(
      (seatRow) => seatRow.row === row
    );
  };

  // Select or deselect seats
  const handleSeatClick = (seatId) => {
    if (bookedSeats.includes(seatId)) return;

    setSelectedSeats((previousSeats) =>
      previousSeats.includes(seatId)
        ? previousSeats.filter(
            (seat) => seat !== seatId
          )
        : [...previousSeats, seatId]
    );
  };

  // Calculate total price
  const totalPrice = selectedSeats.reduce(
    (total, seatId) => {
      const seatDetails = getSeatDetails(seatId);

      return total + (seatDetails?.price || 0);
    },
    0
  );

  // Category-wise seat count
  const categoryCounts = {
    Silver: 0,
    Gold: 0,
    Premium: 0,
  };

  selectedSeats.forEach((seatId) => {
    const seatDetails = getSeatDetails(seatId);

    if (seatDetails) {
      categoryCounts[seatDetails.category]++;
    }
  });

  // Continue to Snacks & Beverages
  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat!");
      return;
    }

    navigate(
      `/snacks/${encodeURIComponent(movie.title)}`,
      {
        state: {
          ...bookingDetails,

          movie,

          movieTitle: movie.title,

          selectedSeats,

          totalPrice,

          ticketTotal: totalPrice,
        },
      }
    );
  };

  return (
    <>
      <Navbar />

      <main className="seat-selection-page">

        <div className="seat-container">

          {/* Back Link */}
          <Link
            to={`/showtime/${encodeURIComponent(movie.title)}`}
            state={bookingDetails}
            className="seat-back-link"
          >
            <ArrowLeft size={18} />
            Back to Showtimes
          </Link>

          {/* Page Heading */}
          <div className="seat-page-heading">

            <span className="seat-section-tag">
              BOOK YOUR SEATS
            </span>

            <h1>Select Your Seats</h1>

            <p>
              Choose your preferred seats for the movie.
            </p>

          </div>

          {/* Movie Information */}
          <div className="seat-movie-card">

            <img
              src={movie.poster}
              alt={movie.title}
            />

            <div className="seat-movie-info">

              <h2>{movie.title}</h2>

              <p>
                {movie.genre.join(" • ")}
              </p>

              <span>
                {movie.duration} | {movie.certificate}
              </span>

              <div className="seat-booking-info">

                <span>
                  Cinema: {bookingDetails.cinema || "Not selected"}
                </span>

                <span>
                  Date: {bookingDetails.date || "Not selected"}
                </span>

                <span>
                  Showtime: {getShowtimeLabel(bookingDetails.showtime)}
                </span>

              </div>

            </div>

          </div>

          {/* Seat Layout Section */}
          <section className="seat-layout-section">

            {/* Section Heading */}
            <div className="seat-3d-heading">

              <span className="seat-section-tag">
                BOOK YOUR EXPERIENCE
              </span>

              <h2>Choose Your Seats</h2>

              <p>
                Select seats using the 2D map or explore
                the cinema in interactive 3D.
              </p>

            </div>

            {/* 2D / 3D Toggle */}
            <div className="seat-view-toggle">

              <button
                type="button"
                className={`seat-view-btn ${
                  viewMode === "2D" ? "active" : ""
                }`}
                onClick={() => setViewMode("2D")}
              >
                <Monitor size={18} />
                2D Seat Map
              </button>

              <button
                type="button"
                className={`seat-view-btn ${
                  viewMode === "3D" ? "active" : ""
                }`}
                onClick={() => setViewMode("3D")}
              >
                <Box size={18} />
                3D Cinema View
              </button>

            </div>

            {/* 2D Seat Map */}
            {viewMode === "2D" && (

              <div className="seat-2d-view">

                {/* Cinema Screen */}
                <div className="screen-container">

                  <Monitor size={25} />

                  <div className="screen"></div>

                  <p>SCREEN THIS WAY</p>

                </div>

                {/* 2D Seats */}
                <div className="seat-map">

                  {seatRows.map((rowData, rowIndex) => {

                    const {
                      row,
                      category,
                      price,
                    } = rowData;

                    const previousCategory =
                      seatRows[rowIndex - 1]?.category;

                    const categoryChanged =
                      category !== previousCategory;

                    return (
                      <div key={row}>

                        {/* Category Heading */}
                        {categoryChanged && (

                          <div
                            className={`seat-row-category ${category.toLowerCase()}`}
                          >
                            <span>
                              {category} CLASS
                            </span>

                            <span>
                              ₹{price} per seat
                            </span>
                          </div>

                        )}

                        {/* Individual Seat Row */}
                        <div className="seat-row">

                          <span className="row-label">
                            {row}
                          </span>

                          <div className="seats">

                            {Array.from(
                              { length: seatsPerRow },
                              (_, index) => {

                                const seatId =
                                  `${row}${index + 1}`;

                                const isBooked =
                                  bookedSeats.includes(seatId);

                                const isSelected =
                                  selectedSeats.includes(seatId);

                                return (
                                  <button
                                    key={seatId}
                                    type="button"
                                    className={`seat ${category.toLowerCase()} ${
                                      isBooked
                                        ? "booked"
                                        : isSelected
                                        ? "selected"
                                        : "available"
                                    }`}
                                    disabled={isBooked}
                                    onClick={() =>
                                      handleSeatClick(seatId)
                                    }
                                    title={`${seatId} - ${category} - ₹${price}`}
                                    aria-label={`${seatId}, ${category}, ₹${price}, ${
                                      isBooked
                                        ? "Booked"
                                        : isSelected
                                        ? "Selected"
                                        : "Available"
                                    }`}
                                  >
                                    <Armchair size={17} />
                                  </button>
                                );
                              }
                            )}

                          </div>

                          <span className="row-label">
                            {row}
                          </span>

                        </div>

                      </div>
                    );
                  })}

                </div>

              </div>

            )}

            {/* 3D Cinema View */}
            {viewMode === "3D" && (

              <div className="seat-3d-view">

                <div className="seat-3d-instructions">
                  <Box size={17} />

                  <span>
                    Drag to rotate • Scroll to zoom •
                    Click seats to select
                  </span>
                </div>

                <CinemaHall3D
                  selectedSeats={selectedSeats}
                  bookedSeats={bookedSeats}
                  onSeatSelect={handleSeatClick}
                />

              </div>

            )}

            {/* Seat Availability Legend */}
            <div className="seat-legend">

              <div>
                <span className="legend-seat available"></span>
                Available
              </div>

              <div>
                <span className="legend-seat selected"></span>
                Selected
              </div>

              <div>
                <span className="legend-seat booked"></span>
                Booked
              </div>

            </div>

            {/* Category Pricing */}
            <div className="seat-category-legend">

              <div className="category-price silver-price">
                <span>Silver</span>
                <strong>₹180</strong>
              </div>

              <div className="category-price gold-price">
                <span>Gold</span>
                <strong>₹250</strong>
              </div>

              <div className="category-price premium-price">
                <span>Premium</span>
                <strong>₹350</strong>
              </div>

            </div>

          </section>

          {/* Booking Summary */}
          <section className="seat-summary">

            <div className="seat-summary-details">

              <h2>Booking Summary</h2>

              <p>
                Selected Seats:

                <strong>
                  {selectedSeats.length > 0
                    ? selectedSeats.join(", ")
                    : " None"}
                </strong>
              </p>

              <p>
                Number of Seats:

                <strong>
                  {selectedSeats.length}
                </strong>
              </p>

              {/* Category-wise Price */}
              {Object.entries(categoryCounts).map(
                ([category, count]) => {

                  if (count === 0) return null;

                  const categoryPrice = seatRows.find(
                    (seat) => seat.category === category
                  ).price;

                  return (
                    <p key={category}>
                      {category} ({count} × ₹{categoryPrice}):

                      <strong>
                        ₹{count * categoryPrice}
                      </strong>
                    </p>
                  );
                }
              )}

              {/* Total */}
              <div className="seat-total">

                <span>Ticket Total</span>

                <strong>
                  ₹{totalPrice}
                </strong>

              </div>

            </div>

            {/* Continue Button */}
            <button
              type="button"
              className="seat-continue-btn"
              disabled={selectedSeats.length === 0}
              onClick={handleContinue}
            >
              <Ticket size={19} />
              Continue to Snacks
            </button>

          </section>

        </div>

      </main>

      <Footer />
    </>
  );
}

export default SeatSelection;
