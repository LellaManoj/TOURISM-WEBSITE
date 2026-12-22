import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/MyBookings.css";

// CHANGE SAMPLE IMAGES HERE
const u = (id) => `https://images.unsplash.com/photo-${id}?w=600&auto=format&fit=crop`;
const samples = [
    { id: "M3-1001", name: "Beach Resort", location: "Goa, India", image: u("1520250497591-112f2f40a3f4"), checkIn: "2027-01-15", checkOut: "2027-01-18", guests: 2, bookedOn: "2026-12-10", status: "Upcoming", total: 20997 },
    { id: "M3-1002", name: "Hill View Resort", location: "Munnar, India", image: u("1582719508461-905c673771fd"), checkIn: "2026-10-05", checkOut: "2026-10-07", guests: 3, bookedOn: "2026-09-12", status: "Completed", total: 11998 },
    { id: "M3-1003", name: "Taj Hotel", location: "Mumbai, India", image: u("1542314831-068cd1dbfeeb"), checkIn: "2026-11-20", checkOut: "2026-11-21", guests: 1, bookedOn: "2026-11-01", status: "Cancelled", total: 7999 },
];
const KEY = "m3_bookings";
const load = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY));
        return Array.isArray(saved) ? saved : samples;
    } catch {
        return samples;
    }
};
const tabs = ["All", "Upcoming", "Completed", "Cancelled"];

export default function MyBookings() {
    const [bookings, setBookings] = useState(load);
    const [tab, setTab] = useState("All");
    const [open, setOpen] = useState(null);
    const [confirmId, setConfirmId] = useState(null);

    const today = new Date().toLocaleDateString("en-CA");
    const all = bookings.map((b) => (b.status === "Upcoming" && b.checkOut < today ? { ...b, status: "Completed" } : b));
    const count = (t) => (t === "All" ? all.length : all.filter((b) => b.status === t).length);
    const shown = all.filter((b) => tab === "All" || b.status === tab);

    const cancel = (id) => {
        const next = bookings.map((b) => (b.id === id ? { ...b, status: "Cancelled" } : b));
        setBookings(next);
        setConfirmId(null);
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
    };

    return (
        <div className="mybookings">
            <header>
                <h1>My Bookings</h1>
                <p>Welcome back! View and manage your trips here.</p>
            </header>
            <main>
                <div className="mb-summary">
                    {tabs.map((t) => <div key={t}><strong>{count(t)}</strong>{t === "All" ? "Total bookings" : `${t} trips`}</div>)}
                </div>
                <div className="mb-tabs">
                    {tabs.map((t) => (
                        <button key={t} className={tab === t ? "active" : ""} aria-pressed={tab === t} onClick={() => setTab(t)}>
                            {t === "All" ? "All Bookings" : t}
                        </button>
                    ))}
                </div>
                {shown.length === 0 && (
                    <p className="mb-empty">No bookings here yet. <Link to="/hotels">Browse hotels</Link></p>
                )}
                {shown.map((b) => (
                    <article className="mb-card" key={b.id}>
                        <img src={b.image} alt={b.name} />
                        <div>
                            <span className={`mb-status ${b.status}`}>{b.status}</span>
                            <h2>{b.name}</h2>
                            <p>{b.location} | ID: {b.id}</p>
                            <p>{b.checkIn} to {b.checkOut} | {b.guests} guest(s)</p>
                            <p>Booked on {b.bookedOn} | <strong>₹{b.total.toLocaleString("en-IN")}</strong></p>
                            <button onClick={() => setOpen(open === b.id ? null : b.id)}>{open === b.id ? "Hide Details" : "View Details"}</button>
                            {b.status === "Upcoming" && (confirmId === b.id ? (
                                <>
                                    <button className="danger" onClick={() => cancel(b.id)}>Yes, cancel</button>
                                    <button onClick={() => setConfirmId(null)}>Keep booking</button>
                                </>
                            ) : (
                                <button className="danger" onClick={() => setConfirmId(b.id)}>Cancel Booking</button>
                            ))}
                            {open === b.id && <p>Demo booking only. No real reservation or payment. Sample check-in 2 PM, check-out 11 AM.</p>}
                        </div>
                    </article>
                ))}
            </main>
        </div>
    );
}
