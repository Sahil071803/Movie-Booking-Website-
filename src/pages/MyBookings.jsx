
import { useEffect, useMemo, useState } from "react";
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
  XCircle,
  CheckCircle,
  History,
  Tag,
  Receipt,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/myBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem("cinebookBookings") || "[]"
    );

    setBookings(savedBookings);
  }, []);

  // Save changes to localStorage.
  const updateBookings = (updatedBookings) => {
    setBookings(updatedBookings);

    localStorage.setItem(
      "cinebookBookings",
      JSON.stringify(updatedBookings)
    );
  };

  const getBookingDate = (booking) => {
    const details = booking.bookingDetails || booking;

    const dateValue =
      details.date || details.selectedDate;

    if (!dateValue) return null;

    const parsedDate = new Date(dateValue);

    return Number.isNaN(parsedDate.getTime())
      ? null
      : parsedDate;
  };

  const getBookingStatus = (booking) => {
    if (
      booking.status === "Cancelled" ||
      booking.bookingStatus === "Cancelled"
    ) {
      return "cancelled";
    }

    const date = getBookingDate(booking);

    if (!date) return "upcoming";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    date.setHours(0, 0, 0, 0);

    return date < today ? "past" : "upcoming";
  };

  const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatINR = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });
  };

  // Filter bookings.
  const filteredBookings = useMemo(() => {
    if (activeFilter === "all") return bookings;

    return bookings.filter((booking) => {
      return getBookingStatus(booking) === activeFilter;
    });
  }, [bookings, activeFilter]);

  const upcomingCount = bookings.filter(
    (booking) => getBookingStatus(booking) === "upcoming"
  ).length;

  const pastCount = bookings.filter(
    (booking) => getBookingStatus(booking) === "past"
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => getBookingStatus(booking) === "cancelled"
  ).length;

  // Cancel booking.
  const handleCancelBooking = (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this demo booking?"
    );

    if (!confirmed) return;

    const updatedBookings = bookings.map((booking) => {
      if (booking.bookingId !== bookingId) {
        return booking;
      }

      return {
        ...booking,
        status: "Cancelled",
        bookingStatus: "Cancelled",
        cancelledAt: new Date().toISOString(),
      };
    });

    updateBookings(updatedBookings);
  };

  const filters = [
    { id: "all", label: "All Bookings", count: bookings.length },
    { id: "upcoming", label: "Upcoming", count: upcomingCount },
    { id: "past", label: "Past", count: pastCount },
    { id: "cancelled", label: "Cancelled", count: cancelledCount },
  ];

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

        {/* BOOKING STATISTICS */}
        <div className="booking-stats">

          <div className="booking-stat-card">
            <Ticket size={21} />
            <div>
              <strong>{bookings.length}</strong>
              <span>Total Bookings</span>
            </div>
          </div>

          <div className="booking-stat-card">
            <CalendarDays size={21} />
            <div>
              <strong>{upcomingCount}</strong>
              <span>Upcoming</span>
            </div>
          </div>

          <div className="booking-stat-card">
            <History size={21} />
            <div>
              <strong>{pastCount}</strong>
              <span>Past Movies</span>
            </div>
          </div>

          <div className="booking-stat-card">
            <XCircle size={21} />
            <div>
              <strong>{cancelledCount}</strong>
              <span>Cancelled</span>
            </div>
          </div>

        </div>

        {/* FILTER TABS */}
        <div className="booking-filter-section">

          <div className="my-bookings-count">
            <span>
              <Ticket size={18} />
              Booking History
            </span>

            <strong>{filteredBookings.length} Bookings</strong>
          </div>

          <div className="booking-filter-tabs">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={
                  activeFilter === filter.id
                    ? "booking-filter-btn active"
                    : "booking-filter-btn"
                }
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
                <span>{filter.count}</span>
              </button>
            ))}
          </div>

        </div>

        {/* EMPTY STATE */}
        {filteredBookings.length === 0 ? (
          <div className="my-bookings-empty">

            <div className="empty-ticket-icon">
              <Film size={42} />
            </div>

            <h2>
              {bookings.length === 0
                ? "No Bookings Yet"
                : "No Bookings Found"}
            </h2>

            <p>
              {bookings.length === 0
                ? "You haven't booked any movie tickets yet. Find a movie and make your first booking!"
                : `You don't have any ${activeFilter} bookings.`}
            </p>

            <Link to="/" className="browse-movies-btn">
              <Clapperboard size={18} />
              Explore Movies
              <ArrowRight size={18} />
            </Link>

          </div>
        ) : (

          /* BOOKING LIST */
          <div className="my-bookings-list">

            {filteredBookings.map((booking, index) => {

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

              const rawShowtime = bookingDetails.showtime;

              const showtime =
                typeof rawShowtime === "object"
                  ? rawShowtime?.time ||
                    rawShowtime?.label ||
                    rawShowtime?.name ||
                    "Not available"
                  : rawShowtime ||
                    bookingDetails.selectedShowtime ||
                    "Not available";

              const status = getBookingStatus(booking);

              const subtotal =
                Number(booking.totalPrice || 0) +
                Number(booking.snackTotal || 0);

              const discount =
                Number(booking.discountAmount || 0);

              const gst =
                Number(booking.gstAmount || 0);

              const totalPaid =
                booking.finalAmount !== undefined
                  ? Number(booking.finalAmount)
                  : subtotal +
                    Number(booking.convenienceFee || 0);

              return (
                <article
                  className={`booking-card booking-${status}`}
                  key={booking.bookingId || index}
                >

                  {/* CARD TOP */}
                  <div className="booking-card-top">

                    <div className="booking-card-title">

                      <span className={`booking-status status-${status}`}>
                        {status === "cancelled" ? (
                          <XCircle size={14} />
                        ) : status === "past" ? (
                          <History size={14} />
                        ) : (
                          <CheckCircle size={14} />
                        )}

                        {status === "cancelled"
                          ? "Cancelled"
                          : status === "past"
                          ? "Completed"
                          : "Upcoming"}
                      </span>

                      <span className="booking-id">
                        Booking ID: {booking.bookingId || "N/A"}
                      </span>

                    </div>

                    <div className="booking-card-total">
                      <span>Total Paid</span>
                      <strong>₹{formatINR(totalPaid)}</strong>
                    </div>

                  </div>

                  {/* MOVIE CONTENT */}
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

                  {/* SNACKS */}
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

                  {/* PAYMENT BREAKDOWN */}
                  <div className="booking-payment-breakdown">

                    <div>
                      <span>
                        <Receipt size={15} />
                        Ticket + Snacks
                      </span>
                      <strong>₹{formatINR(subtotal)}</strong>
                    </div>

                    {discount > 0 && (
                      <div className="booking-discount">
                        <span>
                          <Tag size={15} />
                          Coupon {booking.couponCode || ""}
                        </span>
                        <strong>- ₹{formatINR(discount)}</strong>
                      </div>
                    )}

                    {gst > 0 && (
                      <div>
                        <span>GST ({booking.gstRate || 18}%)</span>
                        <strong>₹{formatINR(gst)}</strong>
                      </div>
                    )}

                    <div>
                      <span>Convenience Fee</span>
                      <strong>
                        ₹{formatINR(booking.convenienceFee)}
                      </strong>
                    </div>

                  </div>

                  {/* CARD FOOTER */}
                  <div className="booking-card-footer">

                    <span>
                      Payment: {booking.paymentMethod || "N/A"}
                    </span>

                    <div className="booking-card-actions">

                      {status !== "cancelled" && (
                        <>
                          <Link
                            to={`/confirmation/${encodeURIComponent(movieTitle)}`}
                            state={booking}
                            className="view-ticket-btn"
                          >
                            View Ticket
                            <ArrowRight size={17} />
                          </Link>

                          {status === "upcoming" && (
                            <button
                              type="button"
                              className="cancel-booking-btn"
                              onClick={() =>
                                handleCancelBooking(booking.bookingId)
                              }
                            >
                              <XCircle size={16} />
                              Cancel
                            </button>
                          )}
                        </>
                      )}

                    </div>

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
