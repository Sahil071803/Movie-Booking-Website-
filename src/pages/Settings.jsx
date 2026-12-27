
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Settings as SettingsIcon,
  UserRound,
  Bell,
  ShieldCheck,
  LockKeyhole,
  Palette,
  Mail,
  Smartphone,
  Eye,
  EyeOff,
  Save,
  ChevronRight,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/settings.css";

function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    booking: true,
    offers: false,
    updates: true,
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: true,
    bookingHistory: false,
  });

  const [showPassword, setShowPassword] = useState(false);

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [theme, setTheme] = useState("dark");

  const toggleNotification = (name) => {
    setNotifications((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const togglePrivacy = (name) => {
    setPrivacy((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const handlePasswordChange = (e) => {
    setPasswords({
      ...passwords,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordSave = () => {
    if (
      !passwords.current ||
      !passwords.newPassword ||
      !passwords.confirm
    ) {
      alert("Please fill all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      alert("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirm) {
      alert("New passwords do not match.");
      return;
    }

    alert("Password updated successfully! (Demo only)");

    setPasswords({
      current: "",
      newPassword: "",
      confirm: "",
    });
  };

  const handleSaveSettings = () => {
    alert("Your settings have been saved! (Demo only)");
  };

  return (
    <>
      <Navbar />

      <main className="settings-page">
        {/* Page Heading */}
        <div className="settings-heading">
          <div>
            <span className="settings-subtitle">ACCOUNT PREFERENCES</span>
            <h1>Settings</h1>
            <p>Customize your CINEBOOK experience.</p>
          </div>

          <Link to="/profile" className="settings-profile-btn">
            <UserRound size={18} />
            My Profile
          </Link>
        </div>

        <div className="settings-layout">

          {/* Sidebar */}
          <aside className="settings-sidebar">
            <h3>ACCOUNT MENU</h3>

            <Link to="/profile" className="settings-nav-item">
              <UserRound size={19} />
              My Profile
              <ChevronRight size={16} />
            </Link>

            <div className="settings-nav-item active">
              <SettingsIcon size={19} />
              Settings
              <ChevronRight size={16} />
            </div>
          </aside>

          {/* Settings Content */}
          <div className="settings-content">

            {/* Notification Settings */}
            <section className="settings-card">
              <div className="settings-card-heading">
                <div className="settings-heading-icon">
                  <Bell size={21} />
                </div>

                <div>
                  <h2>Notifications</h2>
                  <p>Manage how you receive notifications.</p>
                </div>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <Mail size={19} />
                  <div>
                    <h4>Email Notifications</h4>
                    <p>Receive updates through your email.</p>
                  </div>
                </div>

                <button
                  className={`settings-toggle ${notifications.email ? "enabled" : ""}`}
                  onClick={() => toggleNotification("email")}
                  aria-label="Toggle email notifications"
                  aria-pressed={notifications.email}
                >
                  <span></span>
                </button>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <Smartphone size={19} />
                  <div>
                    <h4>Booking Notifications</h4>
                    <p>Get alerts about your movie bookings.</p>
                  </div>
                </div>

                <button
                  className={`settings-toggle ${notifications.booking ? "enabled" : ""}`}
                  onClick={() => toggleNotification("booking")}
                  aria-label="Toggle booking notifications"
                  aria-pressed={notifications.booking}
                >
                  <span></span>
                </button>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <Bell size={19} />
                  <div>
                    <h4>Offers & Promotions</h4>
                    <p>Receive exclusive movie offers and discounts.</p>
                  </div>
                </div>

                <button
                  className={`settings-toggle ${notifications.offers ? "enabled" : ""}`}
                  onClick={() => toggleNotification("offers")}
                  aria-label="Toggle offers notifications"
                  aria-pressed={notifications.offers}
                >
                  <span></span>
                </button>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <SettingsIcon size={19} />
                  <div>
                    <h4>Product Updates</h4>
                    <p>Stay informed about new CINEBOOK features.</p>
                  </div>
                </div>

                <button
                  className={`settings-toggle ${notifications.updates ? "enabled" : ""}`}
                  onClick={() => toggleNotification("updates")}
                  aria-label="Toggle product updates"
                  aria-pressed={notifications.updates}
                >
                  <span></span>
                </button>
              </div>
            </section>

            {/* Privacy Settings */}
            <section className="settings-card">
              <div className="settings-card-heading">
                <div className="settings-heading-icon purple">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <h2>Privacy & Security</h2>
                  <p>Control your account privacy preferences.</p>
                </div>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <Eye size={19} />
                  <div>
                    <h4>Profile Visibility</h4>
                    <p>Allow your profile to be visible.</p>
                  </div>
                </div>

                <button
                  className={`settings-toggle ${privacy.profileVisibility ? "enabled" : ""}`}
                  onClick={() => togglePrivacy("profileVisibility")}
                  aria-label="Toggle profile visibility"
                  aria-pressed={privacy.profileVisibility}
                >
                  <span></span>
                </button>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <LockKeyhole size={19} />
                  <div>
                    <h4>Booking History Privacy</h4>
                    <p>Allow others to view your booking history.</p>
                  </div>
                </div>

                <button
                  className={`settings-toggle ${privacy.bookingHistory ? "enabled" : ""}`}
                  onClick={() => togglePrivacy("bookingHistory")}
                  aria-label="Toggle booking history privacy"
                  aria-pressed={privacy.bookingHistory}
                >
                  <span></span>
                </button>
              </div>
            </section>

            {/* Password Settings */}
            <section className="settings-card">
              <div className="settings-card-heading">
                <div className="settings-heading-icon red">
                  <LockKeyhole size={21} />
                </div>

                <div>
                  <h2>Change Password</h2>
                  <p>Keep your account secure with a strong password.</p>
                </div>
              </div>

              <div className="settings-password-form">
                <div className="settings-field">
                  <label>Current Password</label>
                  <div className="settings-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="current"
                      placeholder="Enter current password"
                      value={passwords.current}
                      onChange={handlePasswordChange}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="settings-field">
                  <label>New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    placeholder="Enter new password"
                    value={passwords.newPassword}
                    onChange={handlePasswordChange}
                  />
                </div>

                <div className="settings-field">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    name="confirm"
                    placeholder="Confirm new password"
                    value={passwords.confirm}
                    onChange={handlePasswordChange}
                  />
                </div>

                <button
                  className="settings-password-btn"
                  onClick={handlePasswordSave}
                >
                  Update Password
                </button>
              </div>
            </section>

            {/* Appearance Settings */}
            <section className="settings-card">
              <div className="settings-card-heading">
                <div className="settings-heading-icon orange">
                  <Palette size={21} />
                </div>

                <div>
                  <h2>Appearance</h2>
                  <p>Choose your preferred website appearance.</p>
                </div>
              </div>

              <div className="settings-theme-options">
                <button
                  className={`settings-theme-card ${theme === "dark" ? "selected" : ""}`}
                  onClick={() => setTheme("dark")}
                >
                  <div className="theme-preview dark-preview"></div>
                  <span>Dark Mode</span>
                  {theme === "dark" && <span className="theme-check">✓</span>}
                </button>

                <button
                  className={`settings-theme-card ${theme === "light" ? "selected" : ""}`}
                  onClick={() => setTheme("light")}
                >
                  <div className="theme-preview light-preview"></div>
                  <span>Light Mode</span>
                  {theme === "light" && <span className="theme-check">✓</span>}
                </button>
              </div>

              <p className="settings-theme-note">
                Theme selection is currently a frontend demo preference.
              </p>
            </section>

            {/* Save Settings */}
            <div className="settings-save-area">
              <button
                className="settings-save-btn"
                onClick={handleSaveSettings}
              >
                <Save size={18} />
                Save All Settings
              </button>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Settings;
