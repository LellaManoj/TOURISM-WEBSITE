import { Link } from 'react-router-dom'

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function DestinationCard({ destination }) {
  return (
    <article className="destination-card">
      <Link
        className="destination-card__link"
        to={`/destinations/${destination.slug}`}
        aria-label={`Explore ${destination.name}`}
      >
        <div className="destination-card__image-wrap">
          <img src={destination.image} alt={`${destination.name} travel destination`} />
        </div>
        <div className="destination-card__body">
          <h3>{destination.name}</h3>
          <p className="destination-card__location">{destination.location}</p>
          <p className="destination-card__description">{destination.description}</p>
          <p className="destination-card__rating">
            <span aria-hidden="true">★</span>
            <strong>{destination.rating}</strong>
            <span>(5k+ reviews)</span>
          </p>
          <div className="destination-card__footer">
            <p>From <strong>₹{destination.price.toLocaleString('en-IN')}</strong> / person</p>
            <span className="destination-card__arrow" aria-hidden="true">
              <ArrowIcon />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}