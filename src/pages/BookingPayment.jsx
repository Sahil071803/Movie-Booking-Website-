
import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

import {
  ArrowLeft,
  Ticket,
  CreditCard,
  Smartphone,
  Landmark,
  ShieldCheck,
  CheckCircle,
  Clapperboard,
  Popcorn,
  Tag,
  X,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/bookingPayment.css";

const GST_RATE = 18;

const coupons = {
  CINE10: {
    type: "percentage",
    value: 10,
    maxDiscount: 150,
    minAmount: 300,
    description: "10% off, maximum ₹150",
  },
  MOVIE50: {
    type: "flat",
    value: 50,
    minAmount: 200,
    description: "Flat ₹50 off",
  },
  FIRST20: {
    type: "percentage",
    value: 20,
    maxDiscount: 200,
    minAmount: 500,
    description: "20% off, maximum ₹200",
  },
  POPCORN15: {
    type: "snacks",
    value: 15,
    maxDiscount: 100,
    minAmount: 150,
    description: "15% off snacks, maximum ₹100",
  },
};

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

function formatINR(amount) {
  return Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function BookingPayment() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state || {};

  const {
    movie,
    selectedSeats = [],
    totalPrice = 0,
    includeSnacks = false,
    snacks = [],
    snackTotal = 0,
  } = booking;

  const bookingDetails = booking.bookingDetails || booking;

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [couponError, setCouponError] = useState(false);

  // Base amounts
  const ticketAmount = Number(totalPrice) || 0;
  const finalSnackTotal = includeSnacks
    ? Number(snackTotal) || 0
    : 0;

  const convenienceFee = selectedSeats.length * 20;

  // Coupon discount calculation
  const subtotal = ticketAmount + finalSnackTotal;

  const coupon = coupons[appliedCoupon];

  let discountAmount = 0;

  if (coupon) {
    if (coupon.type === "percentage") {
      discountAmount = Math.min(
        (subtotal * coupon.value) / 100,
        coupon.maxDiscount
      );
    } else if (coupon.type === "flat") {
      discountAmount = coupon.value;
    } else if (coupon.type === "snacks") {
      discountAmount = Math.min(
        (finalSnackTotal * coupon.value) / 100,
        coupon.maxDiscount
      );
    }
  }

  discountAmount = Math.min(
    Math.round(discountAmount * 100) / 100,
    subtotal
  );

  // GST calculation on discounted ticket + snack subtotal
  const taxableAmount = Math.max(0, subtotal - discountAmount);

  const gstAmount =
    Math.round(taxableAmount * (GST_RATE / 100) * 100) / 100;

  // Final amount
  const finalAmount =
    Math.round(
      (taxableAmount + gstAmount + convenienceFee) * 100
    ) / 100;

  // Apply coupon
  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();

    if (!code) {
      setCouponError(true);
      setCouponMessage("Please enter a coupon code.");
      return;
    }

    const selectedCoupon = coupons[code];

    if (!selectedCoupon) {
      setCouponError(true);
      setCouponMessage("Invalid coupon code. Please try again.");
      return;
    }

    if (subtotal < selectedCoupon.minAmount) {
      setCouponError(true);
      setCouponMessage(
        `Minimum booking amount for this coupon is ₹${selectedCoupon.minAmount}.`
      );
      return;
    }

    if (selectedCoupon.type === "snacks" && finalSnackTotal === 0) {
      setCouponError(true);
      setCouponMessage(
        "This coupon is valid only when you order snacks."
      );
      return;
    }

    setAppliedCoupon(code);
    setCouponError(false);
    setCouponMessage(`${code} applied successfully!`);
  };

  // Remove coupon
  const handleRemoveCoupon = () => {
    setAppliedCoupon("");
    setCouponInput("");
    setCouponMessage("Coupon removed.");
    setCouponError(false);
  };

  // Handle demo payment
  const handlePayment = () => {
    if (!paymentMethod) {
      alert("Please select a payment method.");
      return;
    }

    navigate(
      `/confirmation/${encodeURIComponent(movie.title)}`,
      {
        state: {
          movie,
          bookingDetails,
          selectedSeats,
          totalPrice: ticketAmount,
          convenienceFee,
          includeSnacks,
          snacks: includeSnacks ? snacks : [],
          snackTotal: finalSnackTotal,
          discountAmount,
          couponCode: appliedCoupon || "",
          gstRate: GST_RATE,
          gstAmount,
          taxableAmount,
          finalAmount,
          paymentMethod,
          bookingId: `CINE${Date.now().toString().slice(-8)}`,
        },
      }
    );
  };

  // Booking details missing
  if (!movie || selectedSeats.length === 0) {
    return (
      <>
        <Navbar />

        <div className="payment-error">
          <div className="payment-error-icon">
            <Ticket size={40} />
          </div>

          <h2>Booking Details Not Found</h2>

          <p>
            Please select your movie and seats before proceeding
            to payment.
          </p>

          <Link to="/" className="payment-home-btn">
            Back to Home
          </Link>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="booking-payment-page">
        <div className="booking-payment-container">

          {/* Back Navigation */}
          <Link
            to={
              includeSnacks
                ? `/snacks/${encodeURIComponent(movie.title)}`
                : `/seats/${encodeURIComponent(movie.title)}`
            }
            state={{
              ...booking,
              movie,
              bookingDetails,
              selectedSeats,
              totalPrice,
              includeSnacks,
              snacks,
              snackTotal,
            }}
            className="payment-back-link"
          >
            <ArrowLeft size={18} />
            Back to {includeSnacks ? "Snacks" : "Seat Selection"}
          </Link>

          {/* Page Heading */}
          <div className="payment-heading">
            <span className="payment-tag">FINAL STEP</span>

            <h1>Checkout & Payment</h1>

            <p>
              Review your booking details and complete your reservation.
            </p>
          </div>

          <div className="payment-layout">

            {/* LEFT: Booking Summary */}
            <section className="payment-summary-card">

              <div className="payment-card-heading">
                <h2>Booking Summary</h2>
                <Ticket size={22} />
              </div>

              {/* Movie Information */}
              <div className="payment-movie">
                <img
                  src={movie.poster}
                  alt={movie.title}
                />

                <div className="payment-movie-info">
                  <h3>{movie.title}</h3>

                  <p>{movie.genre?.join(" • ")}</p>

                  <span>
                    {movie.duration} | {movie.certificate}
                  </span>
                </div>
              </div>

              {/* Booking Details */}
              <div className="payment-booking-info">

                <div className="payment-info-row">
                  <span>Cinema</span>
                  <strong>
                    {bookingDetails.cinema || "Not selected"}
                  </strong>
                </div>

                <div className="payment-info-row">
                  <span>Date</span>
                  <strong>
                    {bookingDetails.date || "Not selected"}
                  </strong>
                </div>

                <div className="payment-info-row">
                  <span>Showtime</span>
                  <strong>
                    {getShowtimeLabel(bookingDetails.showtime)}
                  </strong>
                </div>

                <div className="payment-info-row">
                  <span>Selected Seats</span>
                  <strong>{selectedSeats.join(", ")}</strong>
                </div>

                <div className="payment-info-row">
                  <span>Total Seats</span>
                  <strong>{selectedSeats.length}</strong>
                </div>

              </div>

              {/* Selected Snacks */}
              {includeSnacks && snacks.length > 0 && (
                <div className="payment-snacks-section">

                  <div className="payment-snacks-heading">
                    <Popcorn size={20} />
                    <h3>Snacks & Beverages</h3>
                  </div>

                  {snacks.map((item) => (
                    <div
                      className="payment-info-row payment-snack-row"
                      key={item.id}
                    >
                      <span>
                        {item.emoji} {item.name} × {item.quantity}
                      </span>

                      <strong>
                        ₹{item.price * item.quantity}
                      </strong>
                    </div>
                  ))}

                </div>
              )}

              {/* Coupon Section */}
              <div className="payment-coupon-section">

                <div className="payment-coupon-heading">
                  <Tag size={20} />
                  <h3>Apply Coupon</h3>
                </div>

                {appliedCoupon ? (
                  <div className="applied-coupon">
                    <div>
                      <CheckCircle size={19} />
                      <span>
                        <strong>{appliedCoupon}</strong>
                        <small>Coupon successfully applied</small>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      aria-label="Remove coupon"
                    >
                      <X size={18} />
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="coupon-input-row">
                    <input
                      type="text"
                      placeholder="Enter coupon code"
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value);
                        setCouponMessage("");
                      }}
                    />

                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                    >
                      Apply
                    </button>
                  </div>
                )}

                {couponMessage && (
                  <p
                    className={`coupon-message ${
                      couponError ? "error" : "success"
                    }`}
                  >
                    {couponMessage}
                  </p>
                )}

                <div className="available-coupons">
                  <span>Available offers</span>

                  {Object.entries(coupons).map(([code, offer]) => (
                    <button
                      type="button"
                      key={code}
                      onClick={() => {
                        setCouponInput(code);
                        setCouponMessage("");
                        setCouponError(false);
                      }}
                    >
                      <strong>{code}</strong>
                      <small>{offer.description}</small>
                    </button>
                  ))}
                </div>

              </div>

              {/* Price Details */}
              <div className="payment-price-details">

                <h3>Price Breakdown</h3>

                <div className="payment-info-row">
                  <span>Ticket Amount</span>
                  <strong>₹{formatINR(ticketAmount)}</strong>
                </div>

                {includeSnacks && (
                  <div className="payment-info-row">
                    <span>Snacks & Beverages</span>
                    <strong>₹{formatINR(finalSnackTotal)}</strong>
                  </div>
                )}

                <div className="payment-info-row">
                  <span>Subtotal</span>
                  <strong>₹{formatINR(subtotal)}</strong>
                </div>

                {discountAmount > 0 && (
                  <div className="payment-info-row discount-row">
                    <span>
                      Coupon Discount ({appliedCoupon})
                    </span>
                    <strong>
                      - ₹{formatINR(discountAmount)}
                    </strong>
                  </div>
                )}

                <div className="payment-info-row">
                  <span>Taxable Amount</span>
                  <strong>₹{formatINR(taxableAmount)}</strong>
                </div>

                <div className="payment-info-row">
                  <span>GST ({GST_RATE}%)</span>
                  <strong>₹{formatINR(gstAmount)}</strong>
                </div>

                <div className="payment-info-row">
                  <span>Convenience Fee</span>
                  <strong>₹{formatINR(convenienceFee)}</strong>
                </div>

                <div className="payment-total-row">
                  <span>Total Payable</span>
                  <strong>₹{formatINR(finalAmount)}</strong>
                </div>

                <p className="payment-gst-note">
                  GST is calculated at an illustrative {GST_RATE}% demo
                  rate on the discounted ticket and snack subtotal.
                </p>

              </div>

            </section>

            {/* RIGHT: Payment Methods */}
            <section className="payment-method-card">

              <div className="payment-card-heading">
                <h2>Payment Method</h2>
                <CreditCard size={22} />
              </div>

              <p className="payment-description">
                Choose your preferred payment method.
              </p>

              <div className="payment-method-list">

                {/* UPI */}
                <button
                  type="button"
                  className={`payment-method ${
                    paymentMethod === "upi" ? "selected" : ""
                  }`}
                  onClick={() => setPaymentMethod("upi")}
                >
                  <Smartphone size={23} />

                  <span>
                    <strong>UPI Payment</strong>
                    <small>Google Pay, PhonePe, Paytm</small>
                  </span>

                  {paymentMethod === "upi" && (
                    <CheckCircle
                      className="payment-check"
                      size={20}
                    />
                  )}
                </button>

                {/* Card */}
                <button
                  type="button"
                  className={`payment-method ${
                    paymentMethod === "card" ? "selected" : ""
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <CreditCard size={23} />

                  <span>
                    <strong>Credit / Debit Card</strong>
                    <small>Visa, Mastercard, RuPay</small>
                  </span>

                  {paymentMethod === "card" && (
                    <CheckCircle
                      className="payment-check"
                      size={20}
                    />
                  )}
                </button>

                {/* Net Banking */}
                <button
                  type="button"
                  className={`payment-method ${
                    paymentMethod === "bank" ? "selected" : ""
                  }`}
                  onClick={() => setPaymentMethod("bank")}
                >
                  <Landmark size={23} />

                  <span>
                    <strong>Net Banking</strong>
                    <small>All major Indian banks</small>
                  </span>

                  {paymentMethod === "bank" && (
                    <CheckCircle
                      className="payment-check"
                      size={20}
                    />
                  )}
                </button>

              </div>

              {/* Security Information */}
              <div className="payment-security">
                <ShieldCheck size={25} />

                <div>
                  <strong>Secure Checkout</strong>
                  <p>
                    Your booking information is displayed securely.
                  </p>
                </div>
              </div>

              {/* Payment Button */}
              <button
                type="button"
                className="confirm-payment-btn"
                onClick={handlePayment}
              >
                <Ticket size={20} />
                Pay ₹{formatINR(finalAmount)}
              </button>

              <p className="payment-disclaimer">
                Demo payment only. No real money will be charged.
              </p>

              <div className="payment-brand">
                <Clapperboard size={17} />
                CINEBOOK
              </div>

            </section>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default BookingPayment;
