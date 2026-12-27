
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  Clapperboard,
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Popcorn,
} from "lucide-react";

import "../styles/auth.css";

function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const returnTo = location.state?.from || "/";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const { fullName, email, password, confirmPassword } = formData;

    if (fullName.trim().length < 3) {
      setError("Please enter your full name.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreeTerms) {
      setError("Please accept the Terms & Conditions.");
      return;
    }

    const userData = {
      name: fullName.trim(),
      email: email.trim(),
      phone: "",
      location: "",
    };

    localStorage.setItem("cinebookUser", JSON.stringify(userData));

    navigate(returnTo, { replace: true });
  };

  return (
    <div className="register-page">
      <div className="register-overlay"></div>

      <Link to="/" className="register-home-link">
        <ArrowRight className="back-arrow" size={18} />
        Back to Home
      </Link>

      <div className="register-container">

        {/* LEFT BRANDING SECTION */}
        <div className="register-branding">

          <Link to="/" className="register-logo">
            <span className="register-logo-icon">
              <Clapperboard size={25} />
            </span>

            <span>
              CINE<span>BOOK</span>
            </span>
          </Link>

          <div className="register-brand-content">
            <span className="register-tagline">
              YOUR MOVIE EXPERIENCE STARTS HERE
            </span>

            <h1>
              Movies are better
              <br />
              when shared with
              <br />
              <span>great memories.</span>
            </h1>

            <p>
              Create your CINEBOOK account and discover movies,
              book your favourite seats, and enjoy every moment
              at the cinema.
            </p>

            <div className="register-benefits">
              <div>
                <CheckCircle2 size={19} />
                <span>Easy movie ticket booking</span>
              </div>

              <div>
                <ShieldCheck size={19} />
                <span>Your booking details in one place</span>
              </div>

              <div>
                <Popcorn size={19} />
                <span>Snacks and combos with your tickets</span>
              </div>
            </div>
          </div>

          <div className="register-brand-footer">
            © 2026 CINEBOOK. All rights reserved.
          </div>
        </div>

        {/* RIGHT FORM SECTION */}
        <div className="register-form-section">

          <div className="register-form-header">
            <span className="register-welcome">
              WELCOME TO CINEBOOK
            </span>

            <h2>Create Your Account</h2>

            <p>
              Enter your details below to get started.
            </p>
          </div>

          <form className="register-form" onSubmit={handleSubmit}>

            {/* FULL NAME */}
            <div className="register-input-group">
              <label htmlFor="fullName">Full Name</label>

              <div className="register-input-wrapper">
                <UserRound size={19} />

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="register-input-group">
              <label htmlFor="email">Email Address</label>

              <div className="register-input-wrapper">
                <Mail size={19} />

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="register-input-group">
              <label htmlFor="password">Password</label>

              <div className="register-input-wrapper">
                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <span className="register-input-hint">
                Use at least 8 characters.
              </span>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="register-input-group">
              <label htmlFor="confirmPassword">Confirm Password</label>

              <div className="register-input-wrapper">
                <Lock size={19} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* TERMS */}
            <div className="register-terms">
              <input
                type="checkbox"
                id="agreeTerms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />

              <label htmlFor="agreeTerms">
                I agree to the Terms & Conditions and Privacy Policy.
              </label>
            </div>

            {/* ERROR */}
            {error && (
              <div className="register-error">
                {error}
              </div>
            )}

            {/* SUBMIT */}
            <button type="submit" className="register-submit-btn">
              Create Account
              <ArrowRight size={19} />
            </button>

          </form>

          <div className="register-divider">
            <span>OR</span>
          </div>

          <div className="register-login-link">
            Already have an account?
            <Link to="/signup" state={{ from: returnTo }}>
              Sign up
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;
