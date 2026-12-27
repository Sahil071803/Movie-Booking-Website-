
import {
  Clapperboard,
  Mail,
  MapPin,
  Phone,
  Star,
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        <div className="footer-brand">
          <div className="footer-logo">
            <Clapperboard size={28} />
            <h2>
              Movie<span>Time</span>
            </h2>
          </div>

          <p>
            Your ultimate destination for discovering movies,
            booking tickets, and enjoying unforgettable cinema
            experiences.
          </p>

          <div className="footer-socials">
            <a href="#instagram">Instagram</a>
            <a href="#facebook">Facebook</a>
            <a href="#youtube">YouTube</a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/#now-showing">Now Showing</a>
          <a href="/#genres">Explore Genres</a>
          <a href="#offers">Special Offers</a>
        </div>

        <div className="footer-links">
          <h3>Support</h3>
          <a href="#help">Help Center</a>
          <a href="#faq">FAQs</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <Mail size={17} />
            support@movietime.com
          </p>

          <p>
            <Phone size={17} />
            +91 98765 43210
          </p>

          <p>
            <MapPin size={17} />
            India
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} MovieTime. All rights reserved.
        </p>

        <p>
          Made with <Star size={14} /> for movie lovers.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
