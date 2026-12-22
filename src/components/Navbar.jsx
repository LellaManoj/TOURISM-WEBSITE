import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import '../styles/Navbar.css'

const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/destinations', label: 'Destinations' },
    { to: '/packages', label: 'Packages' },
    { to: '/hotels', label: 'Hotels' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
]

// Also used by Footer, so the logo is defined only once
export function Logo() {
    return (
        <Link to="/" className="wl-logo">
            <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
                <circle cx="31" cy="24" r="9" fill="#ff8a1f" />
                <path d="M17 36c3-9 3-16 1-22" stroke="#8a5a2b" strokeWidth="3" fill="none" />
                <path d="M18 14C13 8 7 9 4 15c5-3 9-2 14-1-6 1-9 5-9 11 3-6 6-8 9-11 3 2 6 5 6 10 3-6 1-10-6-10 4-3 9-3 13 0-2-7-9-9-13 0-1-5-5-8-10-8 5 2 7 5 10 8z" fill="#16875a" />
                <path d="M3 37c9-7 17 4 26-1 6-3 11-4 16-2-7 1-10 8-19 9S11 36 3 37z" fill="#0a6fd1" />
            </svg>
            <span>M3-Tourism</span>
        </Link>
    )
}

function Icon({ d }) {
    return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={d} />
        </svg>
    )
}

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)

    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && close()
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [])

    // Any link click inside the header closes the mobile menu
    const handleClick = (e) => e.target.closest('a') && close()

    return (
        <header className="wl-header" onClick={handleClick}>
            <div className="wl-header__inner">
                <Logo />

                <nav id="wl-menu" className={`wl-menu ${open ? 'is-open' : ''}`} aria-label="Main">
                    <ul>
                        {links.map(({ to, label }) => (
                            <li key={to}>
                                <NavLink to={to} end={to === '/'} className="wl-menu__link">{label}</NavLink>
                            </li>
                        ))}
                        <li className="wl-menu__mobile">
                            <NavLink to="/my-bookings" className="wl-menu__link">My Bookings</NavLink>
                        </li>
                    </ul>
                </nav>

                <div className="wl-actions">
                    <Link to="/destinations" className="wl-icon" aria-label="Search destinations">
                        <Icon d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm5 12 4 4" />
                    </Link>
                    <NavLink to="/my-bookings" className="wl-icon wl-actions__bookings"
                        aria-label="My Bookings" title="My Bookings">
                        <Icon d="M5 6h14v14H5zM5 10h14M9 3v4m6-4v4" />
                    </NavLink>
                    <Link to="/login" className="wl-btn wl-btn--outline">Login</Link>
                    <Link to="/register" className="wl-btn wl-btn--solid">Register</Link>
                    <button type="button" className="wl-icon wl-toggle" onClick={() => setOpen(!open)}
                        aria-expanded={open} aria-controls="wl-menu"
                        aria-label={open ? 'Close menu' : 'Open menu'}>
                        <Icon d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
                    </button>
                </div>
            </div>
        </header>
    )
}
