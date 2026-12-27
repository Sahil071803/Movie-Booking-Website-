
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Edit3,
  Ticket,
  Clock,
  Settings,
  LogOut,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/profile.css";

function Profile() {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("cinebookUser");

      return savedUser
        ? {
            name: "Guest User",
            email: "",
            phone: "",
            location: "",
            joined: "December 2026",
            ...JSON.parse(savedUser),
          }
        : {
            name: "Guest User",
            email: "guest@cinebook.com",
            phone: "",
            location: "",
            joined: "December 2026",
          };
    } catch {
      return {
        name: "Guest User",
        email: "guest@cinebook.com",
        phone: "",
        location: "",
        joined: "December 2026",
      };
    }
  });

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = () => {
    if (user.name.trim().length < 3) {
      alert("Please enter a valid name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
      alert("Please enter a valid email.");
      return;
    }

    const updatedUser = {
      name: user.name.trim(),
      email: user.email.trim(),
      phone: user.phone,
      location: user.location,
    };

    localStorage.setItem(
      "cinebookUser",
      JSON.stringify(updatedUser)
    );

    setUser((prev) => ({
      ...prev,
      ...updatedUser,
    }));

    setEditing(false);
    alert("Profile updated successfully!");
  };

  const handleLogout = () => {
    localStorage.removeItem("cinebookUser");
    window.location.href = "/register";
  };

  return (
    <>
      <Navbar />

      <main className="profile-page">

        {/* Heading */}
        <div className="profile-heading">
          <div>
            <span className="profile-subtitle">MY ACCOUNT</span>
            <h1>My Profile</h1>
            <p>Manage your personal information and bookings.</p>
          </div>

          <Link to="/settings" className="profile-settings-btn">
            <Settings size={18} />
            Settings
          </Link>
        </div>

        <div className="profile-layout">

          {/* Profile Sidebar */}
          <section className="profile-card">

            <div className="profile-cover"></div>

            <div className="profile-avatar">
              <UserRound size={42} />
            </div>

            <h2>{user.name}</h2>
            <p className="profile-email">{user.email}</p>

            <span className="profile-member-badge">
              CINEBOOK MEMBER
            </span>

            <div className="profile-card-divider"></div>

            <div className="profile-menu">

              <Link to="/profile" className="profile-menu-item active">
                <UserRound size={19} />
                My Profile
              </Link>

              <Link to="/settings" className="profile-menu-item">
                <Settings size={19} />
                Settings
              </Link>

              <button
                type="button"
                className="profile-menu-item profile-logout"
                onClick={handleLogout}
              >
                <LogOut size={19} />
                Logout
              </button>

            </div>
          </section>

          {/* Personal Details */}
          <section className="profile-details-card">

            <div className="profile-section-heading">
              <div>
                <h2>Personal Information</h2>
                <p>Update your personal details here.</p>
              </div>

              {!editing && (
                <button
                  className="profile-edit-btn"
                  onClick={() => setEditing(true)}
                >
                  <Edit3 size={17} />
                  Edit Profile
                </button>
              )}
            </div>

            <div className="profile-form">

              <div className="profile-field">
                <label>Full Name</label>
                <div className="profile-input-wrapper">
                  <UserRound size={18} />
                  <input
                    name="name"
                    value={user.name}
                    onChange={handleChange}
                    disabled={!editing}
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <div className="profile-input-wrapper">
                  <Mail size={18} />
                  <input
                    name="email"
                    type="email"
                    value={user.email}
                    onChange={handleChange}
                    disabled={!editing}
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <div className="profile-input-wrapper">
                  <Phone size={18} />
                  <input
                    name="phone"
                    value={user.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    disabled={!editing}
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Location</label>
                <div className="profile-input-wrapper">
                  <MapPin size={18} />
                  <input
                    name="location"
                    value={user.location}
                    onChange={handleChange}
                    placeholder="Enter your location"
                    disabled={!editing}
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Member Since</label>
                <div className="profile-input-wrapper">
                  <CalendarDays size={18} />
                  <input value={user.joined} disabled />
                </div>
              </div>

            </div>

            {editing && (
              <div className="profile-form-actions">

                <button
                  className="profile-cancel-btn"
                  onClick={() => {
                    const savedUser = JSON.parse(
                      localStorage.getItem("cinebookUser") || "{}"
                    );

                    setUser((prev) => ({
                      ...prev,
                      ...savedUser,
                    }));

                    setEditing(false);
                  }}
                >
                  Cancel
                </button>

                <button
                  className="profile-save-btn"
                  onClick={handleSave}
                >
                  Save Changes
                </button>

              </div>
            )}

          </section>

        </div>

        {/* Booking Activity */}
        <section className="profile-booking-section">

          <div className="profile-section-heading">
            <div>
              <h2>My Booking Activity</h2>
              <p>Your movie booking overview.</p>
            </div>
          </div>

          <div className="profile-stats">

            <div className="profile-stat-card">
              <div className="profile-stat-icon">
                <Ticket size={23} />
              </div>
              <div>
                <h3>0</h3>
                <p>Total Bookings</p>
              </div>
            </div>

            <div className="profile-stat-card">
              <div className="profile-stat-icon purple">
                <CalendarDays size={23} />
              </div>
              <div>
                <h3>0</h3>
                <p>Upcoming Movies</p>
              </div>
            </div>

            <div className="profile-stat-card">
              <div className="profile-stat-icon orange">
                <Clock size={23} />
              </div>
              <div>
                <h3>0</h3>
                <p>Watched Movies</p>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Profile;

