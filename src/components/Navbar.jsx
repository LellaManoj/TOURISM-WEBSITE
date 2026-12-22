import { Link, NavLink } from 'react-router-dom'
import { Search } from 'lucide-react'
import '../styles/Navbar.css'

function Navbar() {
  return (
    <header className="topbar">
      <div className="nav-shell">
        <Link className="brand" to="/" aria-label="M3-Tourism home">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-palm">🌴</span>
            <span className="brand-wave">〰</span>
          </span>
          <span>M3-Tourism</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/destinations">Destinations</NavLink>
          <NavLink to="/packages">Packages</NavLink>
          <NavLink to="/hotels">Hotels</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <div className="nav-actions">
          <button className="search-button" type="button" aria-label="Search">
            <Search size={20} strokeWidth={2.2} />
          </button>
          <Link className="login-button" to="/login">Login</Link>
          <Link className="register-button" to="/register">Register</Link>
        </div>
      </div>
    </header>
  )
}

export default Navbar