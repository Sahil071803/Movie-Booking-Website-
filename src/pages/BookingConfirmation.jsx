
import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";

import {
  CheckCircle,
  Clapperboard,
  CalendarDays,
  Clock,
  MapPin,
  Armchair,
  Ticket,
  Download,
  Home,
  ShieldCheck,
  Popcorn,
  Tag,
} from "lucide-react";

import { QRCodeSVG } from "qrcode.react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/bookingConfirmation.css";

function getShowtimeLabel(showtime) {
  if (!showtime) return "Not selected";

  if (typeof showtime === "string") {
    return showtime;
  }

  return showtime.time || showtime.label || showtime.name || "Selected";
}

function formatINR(amount) {
  return Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function BookingConfirmation() {
  const location = useLocation();
  const booking = location.state || {};

  const {
    movie,
    selectedSeats = [],
    totalPrice = 0,
    convenienceFee = 0,
    includeSnacks = false,
    snacks = [],
    snackTotal = 0,
    paymentMethod = "upi",
    bookingId: receivedBookingId,
    discountAmount = 0,
    couponCode = "",
    gstRate = 18,
    gstAmount = 0,
    taxableAmount,
  } = booking;

  // Supports booking details passed directly or nested.
  const bookingDetails = booking.bookingDetails || booking;

  const finalSnackTotal = includeSnacks
    ? Number(snackTotal) || 0
    : 0;

  const ticketAmount = Number(totalPrice) || 0;
  const finalConvenienceFee = Number(convenienceFee) || 0;
  const finalDiscount = Number(discountAmount) || 0;
  const finalGST = Number(gstAmount) || 0;

  const finalTaxableAmount =
    taxableAmount !== undefined
      ? Number(taxableAmount)
      : Math.max(
          0,
          ticketAmount + finalSnackTotal - finalDiscount
        );

  const calculatedAmount =
    finalTaxableAmount + finalGST + finalConvenienceFee;

  const finalPaidAmount =
    booking.finalAmount !== undefined
      ? Number(booking.finalAmount)
      : calculatedAmount;

  const [bookingId] = useState(
    () =>
      receivedBookingId ||
      `CINE${Date.now().toString().slice(-8)}`
  );

  const showtime = getShowtimeLabel(bookingDetails.showtime);

  // Save booking to My Bookings history.
  useEffect(() => {
    if (!movie || selectedSeats.length === 0) return;

    const existingBookings = JSON.parse(
      localStorage.getItem("cinebookBookings") || "[]"
    );

    const alreadySaved = existingBookings.some(
      (item) => item.bookingId === bookingId
    );

    if (!alreadySaved) {
      const completeBooking = {
        ...booking,
        movie,
        bookingDetails,
        selectedSeats,
        totalPrice: ticketAmount,
        convenienceFee: finalConvenienceFee,
        includeSnacks,
        snacks: includeSnacks ? snacks : [],
        snackTotal: finalSnackTotal,
        discountAmount: finalDiscount,
        couponCode,
        gstRate,
        gstAmount: finalGST,
        taxableAmount: finalTaxableAmount,
        finalAmount: finalPaidAmount,
        paymentMethod,
        bookingId,
      };

      localStorage.setItem(
        "cinebookBookings",
        JSON.stringify([
          completeBooking,
          ...existingBookings,
        ])
      );
    }
  }, [booking, bookingId]);

  // QR code booking information.
  const qrData = JSON.stringify({
    bookingId,
    movie: movie?.title || "Unknown Movie",
    cinema: bookingDetails.cinema || "Not selected",
    date: bookingDetails.date || "Not selected",
    showtime,
    seats: selectedSeats,
    ticketAmount,
    snacks: includeSnacks ? snacks : [],
    snackTotal: finalSnackTotal,
    subtotal: ticketAmount + finalSnackTotal,
    couponCode,
    discountAmount: finalDiscount,
    taxableAmount: finalTaxableAmount,
    gstRate,
    gstAmount: finalGST,
    convenienceFee: finalConvenienceFee,
    finalAmount: finalPaidAmount,
    paymentMethod,
    status: "Demo Booking Confirmed",
  });

  const handlePrint = () => {
    window.print();
  };

  // Handle missing booking information.
  if (!movie || selectedSeats.length === 0) {
    return (
      <>
        <Navbar />

        <main className="confirmation-error">
          <Ticket size={55} />

          <h1>Booking Details Not Found</h1>

          <p>
            Your booking information is unavailable.
            Please complete the booking process first.
          </p>

          <Link to="/" className="confirmation-home-btn">
            <Home size={18} />
            Back to Home
          </Link>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="confirmation-page">
        <div className="confirmation-container">

          {/* Success Header */}
          <section className="confirmation-header">
            <div className="confirmation-success-icon">
              <CheckCircle size={48} />
            </div>

            <span className="confirmation-tag">
              BOOKING SUCCESSFUL
            </span>

            <h1>Your Movie Ticket is Ready!</h1>

            <p>
              Your demo booking has been confirmed.
              Get ready for an amazing movie experience.
            </p>
          </section>

          {/* Booking Reference */}
          <div className="booking-reference">
            <div>
              <span>BOOKING ID</span>
              <strong>{bookingId}</strong>
            </div>

            <span className="booking-confirmed-status">
              <CheckCircle size={16} />
              Confirmed
            </span>
          </div>

          {/* E-Ticket */}
          <section className="e-ticket">

            {/* Ticket Main */}
            <div className="e-ticket-main">

              {/* Ticket Heading */}
              <div className="e-ticket-heading">
                <div className="e-ticket-brand">
                  <Clapperboard size={23} />

                  <span>
                    CINE<span>BOOK</span>
                  </span>
                </div>

                <span className="e-ticket-label">
                  MOVIE E-TICKET
                </span>
              </div>

              {/* Movie Details */}
              <div className="e-ticket-movie">
                <img
                  src={movie.poster}
                  alt={movie.title}
                />

                <div className="e-ticket-movie-info">
                  <span className="ticket-movie-label">
                    YOUR MOVIE
                  </span>

                  <h2>{movie.title}</h2>

                  <p>{movie.genre?.join(" • ")}</p>

                  <span className="ticket-movie-meta">
                    {movie.duration} | {movie.certificate}
                  </span>
                </div>
              </div>

              {/* Booking Information */}
              <div className="e-ticket-details">

                <div className="ticket-detail-item">
                  <MapPin size={19} />

                  <div>
                    <span>CINEMA</span>
                    <strong>
                      {bookingDetails.cinema || "Not selected"}
                    </strong>
                  </div>
                </div>

                <div className="ticket-detail-item">
                  <CalendarDays size={19} />

                  <div>
                    <span>DATE</span>
                    <strong>
                      {bookingDetails.date || "Not selected"}
                    </strong>
                  </div>
                </div>

                <div className="ticket-detail-item">
                  <Clock size={19} />

                  <div>
                    <span>SHOWTIME</span>
                    <strong>{showtime}</strong>
                  </div>
                </div>

                <div className="ticket-detail-item">
                  <Armchair size={19} />

                  <div>
                    <span>SEATS</span>
                    <strong>{selectedSeats.join(", ")}</strong>
                  </div>
                </div>

              </div>

              {/* Ticket Perforation */}
              <div className="ticket-separator">
                <span></span>
                <span></span>
              </div>

              {/* Ordered Snacks */}
              {includeSnacks && snacks.length > 0 && (
                <div className="ticket-snacks-section">

                  <div className="ticket-snacks-heading">
                    <Popcorn size={21} />
                    <h3>Snacks & Beverages</h3>
                  </div>

                  <div className="ticket-snacks-list">
                    {snacks.map((item) => (
                      <div
                        className="ticket-snack-row"
                        key={item.id}
                      >
                        <div className="ticket-snack-info">
                          <span className="ticket-snack-emoji">
                            {item.emoji || "🍿"}
                          </span>

                          <div>
                            <strong>{item.name}</strong>
                            <span>
                              ₹{item.price} × {item.quantity}
                            </span>
                          </div>
                        </div>

                        <strong>
                          ₹
                          {formatINR(
                            Number(item.price) *
                            Number(item.quantity)
                          )}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="ticket-snacks-total">
                    <span>Snacks Total</span>
                    <strong>₹{formatINR(finalSnackTotal)}</strong>
                  </div>

                </div>
              )}

              {/* Payment Details */}
              <div className="ticket-payment-details">

                <div>
                  <span>Ticket Amount</span>
                  <strong>₹{formatINR(ticketAmount)}</strong>
                </div>

                {includeSnacks && (
                  <div>
                    <span>Snacks & Beverages</span>
                    <strong>₹{formatINR(finalSnackTotal)}</strong>
                  </div>
                )}

                <div>
                  <span>Subtotal</span>
                  <strong>
                    ₹{formatINR(ticketAmount + finalSnackTotal)}
                  </strong>
                </div>

                {/* Coupon Discount */}
                {finalDiscount > 0 && (
                  <div className="ticket-discount-row">
                    <span>
                      <Tag size={14} />
                      Coupon Discount ({couponCode})
                    </span>

                    <strong>
                      - ₹{formatINR(finalDiscount)}
                    </strong>
                  </div>
                )}

                <div>
                  <span>Taxable Amount</span>
                  <strong>
                    ₹{formatINR(finalTaxableAmount)}
                  </strong>
                </div>

                {/* GST */}
                <div className="ticket-gst-row">
                  <span>GST ({gstRate}%)</span>
                  <strong>₹{formatINR(finalGST)}</strong>
                </div>

                <div>
                  <span>Convenience Fee</span>
                  <strong>
                    ₹{formatINR(finalConvenienceFee)}
                  </strong>
                </div>

                <div>
                  <span>Payment Method</span>
                  <strong>
                    {paymentMethod === "upi"
                      ? "UPI"
                      : paymentMethod === "card"
                      ? "Credit / Debit Card"
                      : "Net Banking"}
                  </strong>
                </div>

                <div className="ticket-grand-total">
                  <span>Total Paid (Demo)</span>
                  <strong>₹{formatINR(finalPaidAmount)}</strong>
                </div>

              </div>

            </div>

            {/* QR Ticket Section */}
            <div className="e-ticket-qr-section">

              <div className="ticket-qr-wrapper">
                <QRCodeSVG
                  value={qrData}
                  size={170}
                  level="H"
                  includeMargin={true}
                />
              </div>

              <h3>YOUR TICKET QR CODE</h3>

              <p>
                Scan this demo QR code to view your booking information.
              </p>

              <div className="ticket-qr-reference">
                {bookingId}
              </div>

              <div className="ticket-demo-notice">
                <ShieldCheck size={17} />

                <span>
                  Frontend demo ticket only. Not valid for cinema entry.
                </span>
              </div>
            </div>

          </section>

          {/* Confirmation Message */}
          <div className="confirmation-message">
            <CheckCircle size={20} />

            <div>
              <strong>You're all set!</strong>

              <p>
                Your digital ticket
                {includeSnacks && snacks.length > 0
                  ? " and snacks order"
                  : ""}
                {" "}is ready. Keep your booking details available for reference.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="confirmation-actions">

            <button
              type="button"
              className="download-ticket-btn"
              onClick={handlePrint}
            >
              <Download size={19} />
              Print / Save Ticket
            </button>

            <Link
              to="/my-bookings"
              className="confirmation-home-btn"
            >
              <Ticket size={19} />
              My Bookings
            </Link>

            <Link
              to="/"
              className="confirmation-home-btn"
            >
              <Home size={19} />
              Back to Home
            </Link>

          </div>

          <p className="confirmation-disclaimer">
            CINEBOOK is currently a frontend demonstration.
            No real payment or cinema reservation was created.
          </p>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default BookingConfirmation;
