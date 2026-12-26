
import { Link, useParams } from 'react-router-dom'
import { destinations } from '../data/destinations'
import packages from '../data/packages'
import '../styles/DestinationDetails.css'

// Connect destinations with existing package IDs
const packageIds = {
  goa: 4,
  kashmir: 2,
  bali: 1,
  dubai: 3,
  maldives: 5
}

export default function DestinationDetails() {
  const { id } = useParams()

  const destination = destinations.find(
    (item) => item.slug === id?.toLowerCase()
  )

  if (!destination) {
    return (
      <section className="destination-details destination-details--not-found">
        <h1>Destination not found</h1>
        <p>
          We couldn't find that destination. Browse our available
          places to plan your trip.
        </p>
        <Link className="destination-details__back" to="/destinations">
          Browse destinations
        </Link>
      </section>
    )
  }

  // Find the matching package
  const packageId = packageIds[destination.slug]

  const packageData = packages.find(
    (item) => item.id === packageId
  )

  return (
    <section className="destination-details">

      <div className="destination-details__topbar">
        <Link className="destination-details__back" to="/destinations">
          ← All destinations
        </Link>
      </div>

      <section
        className="destination-details__hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(4, 35, 67, .84), rgba(4, 35, 67, .12)), url(${destination.image})`
        }}
        aria-label={`${destination.name} destination`}
      >
        <div className="destination-details__hero-content">
          <span className="destination-details__category">
            {destination.category}
          </span>

          <h1>{destination.name}</h1>

          <p className="destination-details__location">
            {destination.location}
          </p>

          <p className="destination-details__description">
            {destination.description}
          </p>
        </div>
      </section>

      <div className="destination-details__content">

        <article className="destination-details__overview">
          <h2>About {destination.name}</h2>

          <p>
            {destination.description} Find the highlights that make
            {` ${destination.name} `}a memorable place to visit.
          </p>

          <div className="destination-details__facts">

            <div>
              <span>Category</span>
              <strong>{destination.category}</strong>
            </div>

            <div>
              <span>Region</span>
              <strong>{destination.region}</strong>
            </div>

            <div>
              <span>Guest rating</span>
              <strong>
                ★ {destination.rating} ({destination.reviews.toLocaleString('en-IN')} reviews)
              </strong>
            </div>

          </div>
        </article>

        <aside className="destination-details__price-card">

          {packageData ? (
            <>
              <span>Starting from</span>

              <p>
                <strong>
                  ₹{packageData.price.toLocaleString('en-IN')}
                </strong>
                {' / person'}
              </p>

              <Link to={`/packages/${packageData.id}`}>
                Explore More Travel Packages
              </Link>
            </>
          ) : (
            <>
              <span>Travel Package</span>

              <p className="destination-no-package">
                Coming Soon!
              </p>

              <Link to="/packages">
                Browse All Packages
              </Link>
            </>
          )}

        </aside>

      </div>
    </section>
  )
}
