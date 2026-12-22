import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import '../styles/Footer.css'

function Footer({ compact = false }) {
  return (
    <footer className={compact ? 'site-footer compact' : 'site-footer'}>
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <span className="footer-mark" aria-hidden="true">🌴</span>
            <strong>M3-Tourism</strong>
          </div>
          <p>Explore the world, create unforgettable memories.</p>
        </div>
        <div className="footer-links">
          <h3>Quick Links</h3>
          <div>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/packages">Packages</Link>
            <Link to="/hotels">Hotels</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-row">
            <a href="#facebook" aria-label="Facebook">f</a>
            <a href="#instagram" aria-label="Instagram">◎</a>
            <a href="#youtube" aria-label="YouTube">▶</a>
            <a href="#linkedin" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 M3-Tourism. All rights reserved.</p>
        <div>
          <a href="#privacy">Privacy Policy</a>
          <span>|</span>
          <a href="#terms">Terms &amp; Conditions</a>
        </div>
        <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  )
}

export default Footer