
import { useEffect, useState } from "react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  Search,
  Clapperboard,
  Menu,
  X,
  UserRound,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("cinebookUser");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  // Refresh user information when navigating
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("cinebookUser");

      setCurrentUser(
        savedUser ? JSON.parse(savedUser) : null
      );
    } catch {
      setCurrentUser(null);
    }

    setProfileOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  // Home page section scrolling
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    const sectionId = location.hash.substring(1);

    const timer = setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);

    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  const handleSectionClick = (sectionId) => {
    closeMenu();

    const target = `/#${sectionId}`;

    if (
      location.pathname === "/" &&
      location.hash === `#${sectionId}`
    ) {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      navigate(target);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("cinebookUser");

    setCurrentUser(null);
    setProfileOpen(false);
    setMenuOpen(false);

    navigate("/register");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link
        to="/"
        className="logo"
        onClick={closeMenu}
      >
        <Clapperboard size={27} />

        <span>
          CINE<span className="logo-highlight">BOOK</span>
        </span>
      </Link>

      {/* Navigation Links */}
      <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>

        <Link to="/" onClick={closeMenu}>
          Home
        </Link>

        <button
          type="button"
          onClick={() => handleSectionClick("now-showing")}
        >
          Movies
        </button>

        <button
          type="button"
          onClick={() => handleSectionClick("now-showing")}
        >
          Tickets
        </button>

        <button
          type="button"
          onClick={() => handleSectionClick("contact")}
        >
          Contact
        </button>

        <button
          type="button"
          onClick={() => handleSectionClick("genres")}
        >
          Genres
        </button>

        {!currentUser && (
          <Link
            to="/signup"
            className="nav-signup-link mobile-signup-link"
            onClick={closeMenu}
          >
            Sign Up
          </Link>
        )}

      </div>

      {/* Right Actions */}
      <div className="nav-actions">

        <button
          type="button"
          className="icon-btn"
          aria-label="Search"
        >
          <Search size={20} />
        </button>

        {/* Logged In User */}
        {currentUser ? (

          <div className="nav-profile-container">

            <button
              type="button"
              className="nav-profile-button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
            >
              <span className="nav-profile-avatar">
                <UserRound size={19} />
              </span>

              <span className="nav-profile-name">
                {currentUser.name || "My Account"}
              </span>

              <ChevronDown
                size={16}
                className={
                  profileOpen
                    ? "profile-chevron rotate"
                    : "profile-chevron"
                }
              />
            </button>

            {profileOpen && (
              <div className="nav-profile-dropdown">

                <div className="dropdown-user-info">

                  <div className="dropdown-avatar">
                    <UserRound size={23} />
                  </div>

                  <div>
                    <h4>{currentUser.name || "CINEBOOK User"}</h4>
                    <p>{currentUser.email || ""}</p>
                  </div>

                </div>

                <div className="dropdown-divider"></div>

                <Link to="/profile" onClick={closeMenu}>
                  <UserRound size={18} />
                  My Profile
                </Link>

                <Link to="/settings" onClick={closeMenu}>
                  <Settings size={18} />
                  Settings
                </Link>

                <div className="dropdown-divider"></div>

                <button
                  type="button"
                  className="dropdown-logout"
                  onClick={handleLogout}
                >
                  <LogOut size={18} />
                  Logout
                </button>

              </div>
            )}

          </div>

        ) : (

          <Link
            to="/signup"
            className="nav-signup-link desktop-signup-link"
          >
            Sign Up
          </Link>

        )}

      </div>

      {/* Mobile Menu */}
      <button
        type="button"
        className="mobile-menu"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

    </nav>
  );
}

export default Navbar;
