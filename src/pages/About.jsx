import { Link } from "react-router-dom";
import "../styles/About.css";

// CHANGE IMAGES HERE
const u = (id) => `https://images.unsplash.com/photo-${id}?w=900&auto=format&fit=crop`;
const photos = {
    hero: u("1506905925346-21bda4d32df4"),
    story: u("1512343879784-a960bf40e7f2"),
    beach: u("1507525428034-b723cf961d3e"),
    mountain: u("1464822759023-fed622ff2c3b"),
    road: u("1469854523086-cc02fe5d8800"),
};

const why = ["Trusted travel experiences", "Affordable travel packages", "Carefully selected hotels", "Popular destinations", "Customer satisfaction", "Easy travel planning"];
const services = [
    ["Destination discovery", "Find places that suit your interests."],
    ["Tour packages", "Compare ready-made trips."],
    ["Hotel discovery", "Browse stays by price and rating."],
    ["Travel planning", "Organise dates and travellers."],
    ["Travel experiences", "Enjoy beaches, hills and culture."],
];
const stats = [["10,000+", "Happy travellers"], ["50+", "Destinations"], ["120+", "Tour packages"], ["200+", "Partner hotels"]];

export default function About() {
    return (
        <div className="about">
            <section className="about-hero" style={{ backgroundImage: `url("${photos.hero}")` }}>
                <h1>About M3-Tourism</h1>
                <p>Helping you discover places and plan trips worth remembering.</p>
            </section>

            <section className="about-section about-split">
                <div>
                    <h2>Our story</h2>
                    <p>M3-Tourism brings destinations, packages and hotels together, so travellers can discover new places and plan memorable journeys without the guesswork.</p>
                    <h2>Our mission</h2>
                    <p>To make travel accessible, convenient and enjoyable for everyone.</p>
                    <h2>Our vision</h2>
                    <p>To become a tourism platform travellers trust, in India and around the world.</p>
                </div>
                <img src={photos.story} alt="Coastal holiday scenery" />
            </section>

            <section className="about-section">
                <h2>Why choose M3-Tourism</h2>
                <div className="about-grid">
                    {why.map((w) => <div className="about-box" key={w}><strong>✓ {w}</strong></div>)}
                </div>
                <h2>Our services</h2>
                <div className="about-grid">
                    {services.map(([title, text]) => (
                        <div className="about-box" key={title}><h3>{title}</h3><p>{text}</p></div>
                    ))}
                </div>
            </section>

            <section className="about-stats">
                {stats.map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}
                <small>Demonstration figures only.</small>
            </section>

            <section className="about-section">
                <h2>Travel moments</h2>
                <p>Every traveller is different, so we keep choices clear and planning simple.</p>
                <div className="about-grid">
                    {["beach", "mountain", "road"].map((k) => <img key={k} src={photos[k]} alt={`${k} travel view`} />)}
                </div>
                <div className="about-cta">
                    <h2>Ready to plan your trip?</h2>
                    <Link to="/destinations">Explore Destinations</Link>
                </div>
            </section>
        </div>
    );
}
