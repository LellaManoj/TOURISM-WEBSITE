import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

// CHANGE IMAGES HERE: a path inside "public" (start with /) or a full https link
const photos = {
    // Main website banner
    hero: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&auto=format&fit=crop",

    // Popular destinations
    goa: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&auto=format&fit=crop",

    kerala: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&auto=format&fit=crop",

    kashmir: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=1200&auto=format&fit=crop",

    bali: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&auto=format&fit=crop",

    // Tour packages
    family: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&auto=format&fit=crop",

    honeymoon: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1200&auto=format&fit=crop",

    adventure: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop",

    // Hotels
    taj: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&auto=format&fit=crop",

    beach: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&auto=format&fit=crop",

    hill: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&auto=format&fit=crop",
};
const img = (key) => ({ backgroundImage: `url("${photos[key]}")` });
const destinations = [
    ["Goa", "India", "12,999", "Golden beaches and water sports."],
    ["Kerala", "India", "14,999", "Calm backwaters and green hills."],
    ["Kashmir", "India", "16,999", "Snow peaks, lakes and gardens."],
    ["Bali", "Indonesia", "19,999", "Temples, rice terraces and surf."],
];
const packages = [
    ["Family Vacation", "4 days / 3 nights", "19,999", "Easy-paced sightseeing for all ages.", "family"],
    ["Honeymoon Special", "3 days / 2 nights", "24,999", "A romantic getaway for couples.", "honeymoon"],
    ["Adventure Package", "5 days / 4 nights", "20,999", "Treks, rafting and mountain camps.", "adventure"],
];
const hotels = [
    ["Taj Hotel", "Mumbai, India", "4.8", "7,999", "taj"],
    ["Beach Resort", "Goa, India", "4.7", "6,999", "beach"],
    ["Hill View Resort", "Munnar, India", "4.8", "5,999", "hill"],
];
const reasons = [
    ["🧭", "Trusted travel experiences", "Clear plans from booking to return."],
    ["💰", "Affordable packages", "Prices shown upfront in rupees."],
    ["🏝️", "Popular destinations", "Favourites in India and abroad."],
    ["🎧", "Customer support", "Help before and during your trip."],
];
const reviews = [
    ["Ananya R.", 5, "Our Kerala trip was well paced and the houseboat was a highlight."],
    ["James M.", 4, "Planning Goa from London was simple. Great beach stay."],
    ["Priya S.", 5, "The Kashmir itinerary gave us time to enjoy every stop."],
];

function Heading({ title, to }) {
    return (
        <div className="home-heading">
            <h2>{title}</h2>
            {to && <Link to={to}>View all →</Link>}
        </div>
    );
}

export default function Home() {
    const [form, setForm] = useState({ place: "", date: "", people: "1" });
    const [result, setResult] = useState(null);
    const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const shown = destinations.filter((d) => !result?.place || d[0] === result.place);

    const search = (e) => {
        e.preventDefault();
        setResult(form);
        document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className="home">
            <section className="home-hero" style={img("hero")}>
                <h1>Discover Your<br />Dream Destination.</h1>
                <p><strong>M3-Tourism: explore the world, create unforgettable memories.</strong></p>
                <p>Find destinations, packages and hotels for your next trip in one place.</p>
                <div className="home-actions">
                    <Link className="home-btn" to="/destinations">Explore Destinations</Link>
                    <Link className="home-btn light" to="/packages">Discover Packages</Link>
                </div>
            </section>

            <form className="home-search" onSubmit={search}>
                <label>Destination
                    <select name="place" value={form.place} onChange={update}>
                        <option value="">All destinations</option>
                        {destinations.map(([n]) => <option key={n}>{n}</option>)}
                    </select>
                </label>
                <label>Travellers
                    <input type="number" name="people" min="1" max="20" required value={form.people} onChange={update} />
                </label>
                <label>Travel date
                    <input type="date" name="date" min={new Date().toLocaleDateString("en-CA")} value={form.date} onChange={update} />
                </label>
                <button className="home-btn">Search</button>
            </form>

            <section className="home-section" id="destinations">
                <Heading title="Popular Destinations" to="/destinations" />
                {result && (
                    <p role="status">
                        {result.place || "All destinations"} for {result.people} traveller(s)
                        {result.date && ` on ${result.date}`}.{" "}
                        <button className="home-link" onClick={() => setResult(null)}>Clear search</button>
                    </p>
                )}
                <div className="home-grid four">
                    {shown.map(([name, country, price, text]) => (
                        <article className="home-card" key={name}>
                            <div className="home-photo" style={img(name.toLowerCase())} role="img" aria-label={name} />
                            <div>
                                <h3>{name}</h3>
                                <small>{country}</small>
                                <p>{text}</p>
                                <p><strong>From ₹{price}</strong></p>
                                <Link className="home-btn blue" to="/destinations">Explore More</Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="home-section">
                <Heading title="Featured Tour Packages" to="/packages" />
                <div className="home-grid">
                    {packages.map(([name, days, price, text, file]) => (
                        <article className="home-card" key={name}>
                            <div className="home-photo" style={img(file)} role="img" aria-label={name} />
                            <div>
                                <h3>{name}</h3>
                                <small>{days}</small>
                                <p>{text}</p>
                                <p><strong>From ₹{price}</strong></p>
                                <Link className="home-btn blue" to="/packages">View Package</Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="home-banner">
                <div>
                    <h2>Special travel offers</h2>
                    <p>Sample offer: 10% off family packages booked 30 days ahead.</p>
                </div>
                <Link className="home-btn" to="/packages">See Packages</Link>
            </section>

            <section className="home-section">
                <Heading title="Popular Hotels" to="/hotels" />
                <div className="home-grid">
                    {hotels.map(([name, place, rating, price, file]) => (
                        <article className="home-card" key={name}>
                            <div className="home-photo" style={img(file)} role="img" aria-label={name} />
                            <div>
                                <h3>{name}</h3>
                                <small>{place} | ★ {rating}</small>
                                <p><strong>From ₹{price} / night</strong></p>
                                <Link className="home-btn blue" to="/hotels">View Hotels</Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="home-section">
                <Heading title="Travel Highlights" />
                <p>Beach sunsets in Goa, houseboats in Kerala, mountain mornings in Kashmir and temple walks in Bali.</p>
                <Heading title="Why Choose M3-Tourism" />
                <div className="home-grid four">
                    {reasons.map(([icon, title, text]) => (
                        <div className="home-box" key={title}>
                            <span aria-hidden="true">{icon}</span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="home-section">
                <Heading title="What Travellers Say" />
                <div className="home-grid">
                    {reviews.map(([name, stars, text]) => (
                        <blockquote className="home-box" key={name}>
                            <span className="home-avatar" aria-hidden="true">{name[0]}</span>
                            <h3>{name}</h3>
                            <div className="home-stars" aria-label={`${stars} out of 5`}>{"★".repeat(stars)}</div>
                            <p>{text}</p>
                        </blockquote>
                    ))}
                </div>
                <small>Sample reviews for demonstration.</small>
            </section>

            <section className="home-banner">
                <div>
                    <h2>Ready for your next trip?</h2>
                    <p>Pick a place and we’ll help you plan it.</p>
                </div>
                <Link className="home-btn" to="/destinations">Start Exploring</Link>
            </section>
        </div>
    );
}
