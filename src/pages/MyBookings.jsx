
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Ticket,
  CalendarDays,
  Clock,
  MapPin,
  Armchair,
  Popcorn,
  ArrowRight,
  Clapperboard,
  Film,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/myBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem("cinebookBookings") || "[]"
    );

    setBookings(savedBookings);
  }, []);

  const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="my-bookings-page">
      <Navbar />

      <main className="my-bookings-container">

        {/* PAGE HEADER */}
        <div className="my-bookings-header">
          <div>
            <span className="my-bookings-eyebrow">
              YOUR CINEBOOK ACCOUNT
            </span>

            <h1>My Bookings</h1>

            <p>
              All your movie experiences, together in one place.
            </p>
          </div>

          <div className="my-bookings-header-icon">
            <Ticket size={35} />
          </div>
        </div>

        {/* BOOKING COUNT */}
        <div className="my-bookings-count">
          <span>
            <Ticket size={18} />
            Booking History
          </span>

          <strong>{bookings.length} Bookings</strong>
        </div>

        {/* EMPTY STATE */}
        {bookings.length === 0 ? (
          <div className="my-bookings-empty">
            <div className="empty-ticket-icon">
              <Film size={42} />
            </div>

            <h2>No Bookings Yet</h2>

            <p>
              You haven't booked any movie tickets yet.
              Find a movie and make your first booking!
            </p>

            <Link to="/" className="browse-movies-btn">
              <Clapperboard size={18} />
              Explore Movies
              <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <div className="my-bookings-list">

            {bookings.map((booking, index) => {
              const movieTitle =
                booking.movie?.title ||
                booking.movieTitle ||
                "Movie";

              const poster = booking.movie?.poster;

              const bookingDetails =
                booking.bookingDetails || booking;

              const seats = booking.selectedSeats || [];

              const snacks = booking.snacks || [];

              const bookingDate =
                bookingDetails.date ||
                bookingDetails.selectedDate;

              const showtime =
                bookingDetails.showtime?.label ||
                bookingDetails.showtime ||
                bookingDetails.selectedShowtime ||
                "Not available";

              return (
                <article
                  className="booking-card"
                  key={booking.bookingId || index}
                >
                  <div className="booking-card-top">
                    <div className="booking-card-title">
                      <span className="booking-status">
                        Confirmed
                      </span>

                      <span className="booking-id">
                        Booking ID: {booking.bookingId || "N/A"}
                      </span>
                    </div>

                    <div className="booking-card-total">
                      <span>Total Paid</span>
                      <strong>
                        ₹{Number(booking.finalAmount || 0).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>

                  <div className="booking-card-content">

                    {poster ? (
                      <img
                        src={poster}
                        alt={movieTitle}
                        className="booking-movie-poster"
                      />
                    ) : (
                      <div className="booking-poster-placeholder">
                        <Film size={35} />
                      </div>
                    )}

                    <div className="booking-movie-details">
                      <h2>{movieTitle}</h2>

                      <div className="booking-detail-row">
                        <MapPin size={16} />
                        <span>
                          {bookingDetails.cinema ||
                            bookingDetails.selectedCinema ||
                            "Cinema not available"}
                        </span>
                      </div>

                      <div className="booking-detail-row">
                        <CalendarDays size={16} />
                        <span>{formatDate(bookingDate)}</span>
                      </div>

                      <div className="booking-detail-row">
                        <Clock size={16} />
                        <span>{showtime}</span>
                      </div>

                      <div className="booking-detail-row">
                        <Armchair size={16} />
                        <span>
                          {seats.length
                            ? seats.join(", ")
                            : "Seats not available"}
                        </span>
                      </div>

                      {snacks.length > 0 && (
                        <div className="booking-detail-row">
                          <Popcorn size={16} />
                          <span>
                            {snacks.length} snack item(s) ordered
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {snacks.length > 0 && (
                    <div className="booking-snacks">
                      <strong>
                        <Popcorn size={17} />
                        Snacks Ordered
                      </strong>

                      <p>
                        {snacks.map((item) =>
                          `${item.name} × ${item.quantity}`
                        ).join(" • ")}
                      </p>
                    </div>
                  )}

                  <div className="booking-card-footer">
                    <span>
                      Payment: {booking.paymentMethod || "N/A"}
                    </span>

                    <Link
                      to={`/confirmation/${encodeURIComponent(movieTitle)}`}
                      state={booking}
                      className="view-ticket-btn"
                    >
                      View Ticket
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}

          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}

export default MyBookings;
