import { useState } from "react";
import "../styles/HotelCard.css";
export default function HotelCard({ hotel: h, image, price, booked, onBook }) {
    const key = `m3_liked_${h.id}`;
    const [liked, setLiked] = useState(() => localStorage.getItem(key) === "yes");

    const toggleLike = () => {
        localStorage.setItem(key, liked ? "no" : "yes");
        setLiked(!liked);
    };
    const [saved, setSaved] = useState(false);
    return (
        <article className="hotels-card">
            <button type="button" className={saved ? "hotels-heart saved" : "hotels-heart"}
                aria-pressed={saved} aria-label={`Save ${h.name} to wishlist`} onClick={() => setSaved(!saved)}>
                ♥
            </button>
            <div className="hotels-photo">
                <img src={image} alt={h.name} loading="lazy" />
                <button type="button" className={`hotels-like ${liked ? "liked" : ""}`} onClick={toggleLike}
                    aria-pressed={liked} aria-label={`Like ${h.name}`}>
                    {liked ? "♥" : "♡"}
                </button>
            </div>
            <div className="hotels-info">
                <h3>{h.name}</h3>
                <small>{h.city}, {h.country}</small>
                <div className="hotels-stars" aria-label={`${h.stars} stars`}>{"★".repeat(h.stars)}</div>
                <p>{h.text}</p>
                <ul>{h.facilities.slice(0, 3).map((f) => <li key={f}>{f}</li>)}</ul>
                <details>
                    <summary>View Details</summary>
                    <p>Rating: ★ {h.score} / 5 ({h.reviews} reviews)</p>
                    <p>Sample check-in 2 PM, check-out 11 AM.</p>
                </details>
                <div className="hotels-foot">
                    <strong>{price} <small>/ night</small></strong>
                    <button type="button" className={`hotels-btn ${booked ? "done" : ""}`} onClick={onBook} disabled={booked}>
                        {booked ? "✓ Booked" : "Book Now"}
                    </button>
                </div>
            </div>
        </article>
    );
}