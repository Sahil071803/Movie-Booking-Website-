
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
} from "lucide-react";

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();

  // Preserve the original booking destination.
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
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (formData.fullName.trim().length < 3) {
      setError("Please enter a valid full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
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

    // Save logged-in user for this frontend demo.
    localStorage.setItem("cinebookUser", JSON.stringify(userData));

    // Return to the original booking page.
    navigate(returnTo, { replace: true });
  };

  return (
    <div className="signup-page">
      <div className="signup-container">

        <div className="signup-brand">
          <Link to="/" className="signup-logo">
            <Clapperboard size={30} />

            <span>
              CINE<span>BOOK</span>
            </span>
          </Link>

          <h1>Lights. Camera. Your Movie Journey!</h1>

          <p>
            Join CINEBOOK to explore the latest movies
            and book your favourite cinema seats.
          </p>
        </div>

        <div className="signup-form-container">
          <Link to="/" className="signup-back">
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <h2>Create Account</h2>

          <p className="signup-description">
            Create your account to get started.
          </p>

          <form onSubmit={handleSignup}>

            <div className="signup-field">
              <label>Full Name</label>

              <div className="signup-input">
                <UserRound size={18} />

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="signup-field">
              <label>Email Address</label>

              <div className="signup-input">
                <Mail size={18} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="signup-field">
              <label>Password</label>

              <div className="signup-input">
                <Lock size={18} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="signup-eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <div className="signup-field">
              <label>Confirm Password</label>

              <div className="signup-input">
                <Lock size={18} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="signup-eye"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <label className="signup-terms">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />

              <span>
                I agree to the Terms & Conditions and Privacy Policy.
              </span>
            </label>

            {error && (
              <p className="signup-error">{error}</p>
            )}

            <button type="submit" className="signup-submit">
              Create My Account
            </button>

          </form>

          <div className="signup-login">
            Already have an account?

            <Link
              to="/register"
              state={{ from: returnTo }}
            >
              {" "}Create Account
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Signup;
