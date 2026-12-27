
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  Clapperboard,
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Ticket,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();

  const returnTo = location.state?.from || "/";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (formData.fullName.trim().length < 3) {
      setError("Please enter a valid full name.");
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreeTerms) {
      setError("Please accept the Terms & Conditions.");
      return;
    }

    const userData = {
      name: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: "",
      location: "",
    };

    // Frontend demo registration
    localStorage.setItem(
      "cinebookUser",
      JSON.stringify(userData)
    );

    navigate(returnTo, { replace: true });
  };

  return (
    <div className="signup-page">

      {/* Background */}
      <div className="signup-background"></div>

      {/* Back Home */}
      <Link to="/" className="signup-back-home">
        <ArrowLeft size={17} />
        Back to Home
      </Link>

      <div className="signup-container">

        {/* LEFT SECTION */}

        <div className="signup-left">

          <Link to="/" className="signup-logo">
            <div className="signup-logo-icon">
              <Clapperboard size={26} />
            </div>

            <span>
              CINE<span>BOOK</span>
            </span>
          </Link>

          <div className="signup-left-content">

            <span className="signup-eyebrow">
              YOUR ENTERTAINMENT STARTS HERE
            </span>

            <h1>
              Lights. Camera.
              <br />
              Your <span>Movie Journey!</span>
            </h1>

            <p>
              Join CINEBOOK to explore the latest movies,
              discover exciting experiences and book your
              favourite cinema seats with ease.
            </p>

            <div className="signup-feature-list">

              <div className="signup-feature">
                <span>
                  <Ticket size={21} />
                </span>

                <div>
                  <h4>Easy Movie Booking</h4>
                  <p>
                    Book your favourite movies in just a few clicks.
                  </p>
                </div>
              </div>

              <div className="signup-feature">
                <span>
                  <Sparkles size={21} />
                </span>

                <div>
                  <h4>Choose Your Experience</h4>
                  <p>
                    Select seats and enjoy exciting cinema experiences.
                  </p>
                </div>
              </div>

              <div className="signup-feature">
                <span>
                  <ShieldCheck size={21} />
                </span>

                <div>
                  <h4>Manage Your Bookings</h4>
                  <p>
                    Keep your tickets and booking details together.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="signup-left-footer">
            © 2026 CINEBOOK. ALL RIGHTS RESERVED.
          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="signup-right">

          <div className="signup-form-heading">

            <span className="signup-small-heading">
              GET STARTED
            </span>

            <h2>Create Account</h2>

            <p>
              Create your account to get started with CINEBOOK.
              Your next movie experience is waiting!
            </p>

          </div>

          <form
            className="signup-form"
            onSubmit={handleSignup}
          >

            {/* FULL NAME */}

            <div className="signup-field">
              <label htmlFor="fullName">Full Name</label>

              <div className="signup-input-box">
                <UserRound size={18} />

                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {/* EMAIL */}

            <div className="signup-field">
              <label htmlFor="email">Email Address</label>

              <div className="signup-input-box">
                <Mail size={18} />

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div className="signup-field">
              <label htmlFor="password">Password</label>

              <div className="signup-input-box">
                <Lock size={18} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="signup-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              <span className="signup-hint">
                Password must contain at least 8 characters.
              </span>
            </div>

            {/* CONFIRM PASSWORD */}

            <div className="signup-field">
              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <div className="signup-input-box">
                <Lock size={18} />

                <input
                  id="confirmPassword"
                  type={
                    showConfirmPassword ? "text" : "password"
                  }
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="signup-eye-btn"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* TERMS */}

            <label className="signup-terms">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) =>
                  setAgreeTerms(e.target.checked)
                }
              />

              <span>
                I agree to the Terms & Conditions and Privacy Policy.
              </span>
            </label>

            {/* ERROR */}

            {error && (
              <p className="signup-error">
                {error}
              </p>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              className="signup-submit-btn"
            >
              Create My Account
              <ArrowRight size={18} />
            </button>

          </form>

          {/* REGISTER LINK */}

          <div className="signup-login">
            Already have an account?

            <Link
              to="/register"
              state={{ from: returnTo }}
            >
              Sign In
            </Link>
          </div>

          <div className="signup-bottom-text">
            YOUR NEXT MOVIE EXPERIENCE STARTS HERE
          </div>

        </div>

      </div>
    </div>
  );
}

export default Signup;
