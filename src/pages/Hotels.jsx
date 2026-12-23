import { useState } from "react";
import "../styles/Hotels.css";

// CHANGE IMAGES HERE
const u = (id) => `https://images.unsplash.com/photo-${id}?w=900&auto=format&fit=crop`;
const photos = {
    hero: u("1566073771259-6a8506099945"),
    taj: u("1542314831-068cd1dbfeeb"),
    beach: u("1520250497591-112f2f40a3f4"),
    hill: u("1582719508461-905c673771fd"),
    lake: u("1571896349842-33c89424de2d"),
    ubud: u("1551882547-ff40c63fe5fa"),
    city: u("1564501049412-61c2a3083791"),
    kashmir: u("1595815771614-ade9d652a65d"),
    maldives: u("1514282401047-d79a71a590e8"),
    swiss: u("1571896349842-33c89424de2d"),
    paris: u("1564501049412-61c2a3083791"),
    singapore: u("1542314831-068cd1dbfeeb"),
    thailand: u("1520250497591-112f2f40a3f4"),
};
const bg = (key) => ({ backgroundImage: `url("${photos[key]}")` });

// Sample data: id (photo key), name, city, country, stars, score, reviews, price, facilities, description
const hotels = [
    ["taj", "Taj Hotel", "Mumbai", "India", 5, 4.8, 2140, 7999, ["Free Wi-Fi", "Swimming Pool", "Restaurant", "Room Service", "Air Conditioning"], "Luxury stay close to the city’s landmarks."],
    ["beach", "Beach Resort", "Goa", "India", 4, 4.7, 1320, 6999, ["Free Wi-Fi", "Swimming Pool", "Restaurant", "Parking"], "Ocean views a short walk from the sand."],
    ["hill", "Hill View Resort", "Munnar", "India", 4, 4.8, 860, 5999, ["Free Wi-Fi", "Restaurant", "Parking", "Room Service"], "A quiet nature stay among tea gardens."],
    ["lake", "Lakeside Retreat", "Srinagar", "India", 3, 4.4, 540, 3999, ["Free Wi-Fi", "Parking", "Room Service"], "Simple, warm rooms near Dal Lake."],
    ["ubud", "Ubud Garden Villas", "Bali", "Indonesia", 5, 4.9, 990, 11999, ["Free Wi-Fi", "Swimming Pool", "Fitness Centre", "Air Conditioning"], "Private villas surrounded by greenery."],
    ["city", "City Comfort Inn", "Dubai", "UAE", 3, 4.2, 710, 4999, ["Free Wi-Fi", "Air Conditioning", "Fitness Centre"], "Practical base with easy metro access."],
    ["kashmir", "Snow Peak Lodge", "Kashmir", "India", 4, 4.7, 620, 6499, ["Free Wi-Fi", "Restaurant", "Parking", "Room Service"], "Cosy rooms with mountain views."],
    ["maldives", "Blue Lagoon Villas", "Malé", "Maldives", 5, 4.9, 1150, 11999, ["Free Wi-Fi", "Swimming Pool", "Restaurant", "Room Service"], "Villas beside clear blue water."],
    ["swiss", "Alpine View Hotel", "Interlaken", "Switzerland", 5, 4.9, 870, 11999, ["Free Wi-Fi", "Restaurant", "Parking", "Room Service"], "Mountain views in the heart of the Alps."],
    ["paris", "Paris Central Hotel", "Paris", "France", 4, 4.6, 1540, 10999, ["Free Wi-Fi", "Restaurant", "Room Service", "Air Conditioning"], "Charming rooms with easy access to city sights."],
    ["singapore", "Marina Stay", "Singapore", "Singapore", 4, 4.7, 1180, 9999, ["Free Wi-Fi", "Swimming Pool", "Fitness Centre", "Air Conditioning"], "Modern comfort near the waterfront."],

].map(([id, name, city, country, stars, score, reviews, price, facilities, text]) => ({ id, name, city, country, stars, score, reviews, price, facilities, text }));

const allFacilities = ["Free Wi-Fi", "Swimming Pool", "Restaurant", "Parking", "Air Conditioning", "Room Service", "Fitness Centre"];
const money = (n) => `₹${n.toLocaleString("en-IN")}`;
const today = new Date().toLocaleDateString("en-CA");

export default function Hotels() {
    const [form, setForm] = useState({ city: "", checkIn: "", checkOut: "", guests: "1" });
    const [city, setCity] = useState("");
    const [maxPrice, setMaxPrice] = useState(12000);
    const [stars, setStars] = useState(0);
    const [facilities, setFacilities] = useState([]);
    const [sort, setSort] = useState("");
    const [message, setMessage] = useState("");
    const [booked, setBooked] = useState([]);
    const [popup, setPopup] = useState(null);

    const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const badDates = form.checkIn && form.checkOut && form.checkOut <= form.checkIn;

    const list = hotels
        .filter((h) => (!city || h.city === city) && h.price <= maxPrice && h.stars >= stars && facilities.every((f) => h.facilities.includes(f)))
        .sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : sort === "rating" ? b.score - a.score : 0));

    const search = (e) => {
        e.preventDefault();
        if (badDates) return setMessage("Check-out must be after check-in.");
        setCity(form.city);
        setMessage("");
    };

    const toggle = (f) => setFacilities(facilities.includes(f) ? facilities.filter((x) => x !== f) : [...facilities, f]);

    const reset = () => { setCity(""); setMaxPrice(12000); setStars(0); setFacilities([]); setSort(""); setForm({ ...form, city: "" }); };

    const book = (h) => {
        if (!form.checkIn || !form.checkOut || badDates) return setPopup({ title: "Select your dates", text: "Choose a check-in date and a later check-out date at the top, then press Book Now again." });
        const nights = (new Date(form.checkOut) - new Date(form.checkIn)) / 86400000;
        const booking = { id: `M3-${Date.now()}`, name: h.name, location: `${h.city}, ${h.country}`, image: photos[h.id], checkIn: form.checkIn, checkOut: form.checkOut, guests: Number(form.guests), bookedOn: today, status: "Upcoming", total: nights * h.price };
        try {
            const saved = JSON.parse(localStorage.getItem("m3_bookings")) || [];
            localStorage.setItem("m3_bookings", JSON.stringify([booking, ...saved]));
            setBooked([...booked, h.id]);
            setPopup({ title: "✓ Booked successfully!", text: `${h.name} is booked for ${nights} night(s), total ${money(booking.total)}. Thank you for booking! (Demo only, no payment taken.)` });
        } catch {
            setPopup({ title: "Booking not saved", text: "This browser could not save the demo booking." });
        }
    };

    return (
        <div className="hotels">
            <section className="hotels-hero" style={bg("hero")}>
                <h1>Stay in Comfort</h1>
                <p>Book the best hotels for your journey.</p>
            </section>

            <form className="hotels-search" onSubmit={search}>
                <label>Destination
                    <select name="city" value={form.city} onChange={update}>
                        <option value="">All locations</option>
                        {hotels.map((h) => <option key={h.city}>{h.city}</option>)}
                    </select>
                </label>
                <label>Check-in<input type="date" name="checkIn" min={today} value={form.checkIn} onChange={update} /></label>
                <label>Check-out<input type="date" name="checkOut" min={form.checkIn || today} value={form.checkOut} onChange={update} /></label>
                <label>Guests<input type="number" name="guests" min="1" max="10" required value={form.guests} onChange={update} /></label>
                <button className="hotels-btn orange">Search</button>
            </form>

            {message && (
                <div className="hotels-toast" role="status">
                    {message} <button onClick={() => setMessage("")} aria-label="Close message">✕</button>
                </div>
            )}

            <div className="hotels-body">
                <aside className="hotels-filters">
                    <h2>Filters</h2>
                    <label>Up to {money(maxPrice)} per night
                        <input type="range" min="3000" max="12000" step="500" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
                    </label>
                    <label>Star rating
                        <select value={stars} onChange={(e) => setStars(Number(e.target.value))}>
                            <option value="0">Any</option>
                            <option value="3">3 stars and up</option>
                            <option value="4">4 stars and up</option>
                            <option value="5">5 stars</option>
                        </select>
                    </label>
                    <fieldset>
                        <legend>Facilities</legend>
                        {allFacilities.map((f) => (
                            <label className="check" key={f}>
                                <input type="checkbox" checked={facilities.includes(f)} onChange={() => toggle(f)} />{f}
                            </label>
                        ))}
                    </fieldset>
                    <button className="hotels-btn" onClick={reset}>Clear filters</button>
                </aside>

                <section>
                    <div className="hotels-top">
                        <strong>{list.length} hotel(s) found</strong>
                        <select aria-label="Sort hotels" value={sort} onChange={(e) => setSort(e.target.value)}>
                            <option value="">Recommended</option>
                            <option value="low">Price: low to high</option>
                            <option value="high">Price: high to low</option>
                            <option value="rating">Highest rated</option>
                        </select>
                    </div>
                    {list.length === 0 && <p>No hotels match. Clear the filters or try another location.</p>}
                    <div className="hotels-grid">
                        {list.map((h) => (
                            <article className="hotels-card" key={h.id}>
                                <div className="hotels-photo" style={bg(h.id)} role="img" aria-label={h.name} />
                                <div className="hotels-info">
                                    <h3>{h.name}</h3>
                                    <small>{h.city}, {h.country}</small>
                                    <div className="hotels-stars" aria-label={`${h.stars} stars`}>{"★".repeat(h.stars)}</div>
                                    <small>{h.score}/5 from {h.reviews} reviews</small>
                                    <p>{h.text}</p>
                                    <ul>{h.facilities.slice(0, 3).map((f) => <li key={f}>{f}</li>)}</ul>
                                    <details>
                                        <summary>View Details</summary>
                                        <p>All facilities: {h.facilities.join(", ")}.</p>
                                        <p>Sample check-in 2 PM, check-out 11 AM.</p>
                                    </details>
                                    <div className="hotels-top">
                                        <strong>{money(h.price)} / night</strong>
                                        <button className={booked.includes(h.id) ? "hotels-btn booked" : "hotels-btn"} disabled={booked.includes(h.id)} onClick={() => book(h)}>
                                            {booked.includes(h.id) ? "✓ Booked" : "Book Now"}
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </div>

            {popup && (
                <div className="hotels-overlay">
                    <div className="hotels-popup" role="dialog" aria-modal="true">
                        <h3>{popup.title}</h3>
                        <p>{popup.text}</p>
                        <button autoFocus className="hotels-btn orange" onClick={() => setPopup(null)}>Done</button>
                    </div>
                </div>
            )}
        </div>
    );
}
