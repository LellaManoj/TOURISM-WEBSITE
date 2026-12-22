import { Link } from 'react-router-dom'
import '../styles/Footer.css'
import { Logo } from './Navbar'

const columns = [
    {
        title: 'Quick Links', links: [
            ['Home', '/'], ['About', '/about'], ['Tour Packages', '/packages'],
            ['Hotels', '/hotels'], ['Gallery', '/gallery'],
        ]
    },
    {
        title: 'Popular Destinations', links: ['Goa', 'Kerala', 'Kashmir', 'Bali', 'Dubai', 'Switzerland']
            .map((name) => [name, `/destinations/${name.toLowerCase()}`])
    },
    {
        title: 'Travel Information', links: [
            ['All Destinations', '/destinations'], ['My Bookings', '/my-bookings'],
            ['Travel Help', '/contact'], ['Login', '/login'], ['Create Account', '/register'],
        ]
    },
]

// Sample social links: replace with your own profile URLs
const socials = [
    ['Facebook', 'https://facebook.com', 'M14 8h3V4h-3c-3 0-4 2-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z'],
    ['Instagram', 'https://instagram.com', 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8zm4 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'],
    ['YouTube', 'https://youtube.com', 'M4 6h16q2 0 2 6t-2 6H4q-2 0-2-6t2-6zm6 3v6l5-3-5-3z'],
    ['LinkedIn', 'https://linkedin.com', 'M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm4 6h4v2c2-3 7-3 7 3v7h-4v-6c0-3-3-3-3 0v6h-4z'],
]

export default function Footer() {
    return (
        <footer className="wl-footer">
            <div className="wl-footer__grid">
                <div>
                    <Logo />
                    <p>Explore the world and create unforgettable memories with curated tours, comfortable stays and friendly support.</p>
                    <div className="wl-socials">
                        {socials.map(([name, url, d]) => (
                            <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}>
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                                    <path d={d} fillRule="evenodd" />
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>

                {columns.map(({ title, links }) => (
                    <nav key={title} aria-label={title}>
                        <h2>{title}</h2>
                        <ul>
                            {links.map(([label, to]) => (
                                <li key={label}><Link to={to}>{label}</Link></li>
                            ))}
                        </ul>
                    </nav>
                ))}

                <div>
                    <h2>Contact Us</h2>
                    <address>
                        <p>123 Travel Plaza,<br />Bangalore, India</p>
                        <p><a href="tel:+919876543210">+91 98765 43210</a></p>
                        <p><a href="mailto:hello@M3-Tourism.com">hello@M3-Tourism.com</a></p>
                    </address>
                    <small>Sample details for demonstration only.</small>
                </div>
            </div>
            <p className="wl-footer__copy">© {new Date().getFullYear()} M3-Tourism. All rights reserved.</p>
        </footer>
    )
}
