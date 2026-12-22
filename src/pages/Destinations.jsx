import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import destinationHero from '../assets/destination-hero.png'
import '../styles/Destinations.css'

const destinations = [
  { name: 'Goa', category: 'Beach', region: 'India', rating: 4.8, reviews: 1245, price: 12999, image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=700&q=82' },
  { name: 'Kerala', category: 'Beach', region: 'India', rating: 4.7, reviews: 987, price: 14999, image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=82' },
  { name: 'Kashmir', category: 'Mountain', region: 'India', rating: 4.9, reviews: 1564, price: 18999, image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=700&q=82' },
  { name: 'Bali', category: 'Beach', region: 'International', rating: 4.7, reviews: 2133, price: 19999, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=82' },
  { name: 'Dubai', category: 'International', region: 'International', rating: 4.6, reviews: 1876, price: 24999, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=82' },
  { name: 'Switzerland', category: 'Mountain', region: 'International', rating: 4.9, reviews: 1102, price: 28999, image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=700&q=82' },
  { name: 'Maldives', category: 'Beach', region: 'International', rating: 4.8, reviews: 1654, price: 32999, image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=82' },
  { name: 'Thailand', category: 'Beach', region: 'International', rating: 4.7, reviews: 1325, price: 22999, image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=700&q=82' },
  { name: 'Paris', category: 'Heritage', region: 'International', rating: 4.8, reviews: 2401, price: 26999, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=82' },
  { name: 'Singapore', category: 'International', region: 'International', rating: 4.9, reviews: 1987, price: 27999, image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=700&q=82' },
]

const filters = ['All', 'India', 'International', 'Beach', 'Mountain', 'Heritage']

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function Destinations() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return destinations.filter((item) => {
      const filterMatches =
        activeFilter === 'All' ||
        item.region === activeFilter ||
        item.category === activeFilter
      const searchMatches =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized)
      return filterMatches && searchMatches
    })
  }, [activeFilter, query])

  const perPage = 10
  const pages = Math.max(1, Math.ceil(filtered.length / perPage))
  const visible = filtered.slice((page - 1) * perPage, page * perPage)

  function chooseFilter(filter) {
    setActiveFilter(filter)
    setPage(1)
  }

  return (
    <section className="destinations-page">
      <div className="destination-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(4,70,145,.92) 0%, rgba(24,126,205,.45) 50%, rgba(0,0,0,.04) 100%), url(${destinationHero})` }}>
        <div className="destination-hero__content">
          <h1>Discover Amazing<br />Destinations</h1>
          <p>Explore the world's most beautiful places with Wanderlux.</p>
          <svg className="destination-hero__plane" viewBox="0 0 70 42" aria-hidden="true">
            <path d="M29 19 8 14l-5-4 26 2 11-10 5 1-7 15 22 8-3 4-23-6-4 10-5-1-1-11z" />
          </svg>
        </div>
      </div>

      <div className="destination-toolbar">
        <div className="destination-toolbar__inner">
          <div className="destination-filter" role="group" aria-label="Filter destinations">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => chooseFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <label className="destination-search">
            <SearchIcon />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search destinations..."
              aria-label="Search destinations"
            />
          </label>
          <button type="button" className="destination-search__button" onClick={() => setPage(1)}>Search</button>
        </div>
      </div>

      <div className="destination-list">
        <div className="destination-list__heading">
          <h2>Popular Destinations</h2>
          <Link to="/destinations">View All <ArrowIcon /></Link>
        </div>

        {visible.length > 0 ? (
          <div className="destination-grid">
            {visible.map((destination) => (
              <article className="destination-card" key={destination.name}>
                <div className="destination-card__image-wrap">
                  <img src={destination.image} alt={`${destination.name} travel destination`} />
                  <button type="button" className="destination-card__favorite" aria-label={`Add ${destination.name} to favorites`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
                    </svg>
                  </button>
                </div>
                <div className="destination-card__body">
                  <h3>{destination.name}</h3>
                  <p className="destination-card__rating">
                    <span aria-hidden="true">★</span>
                    <strong>{destination.rating}</strong>
                    <span>(5k+ reviews)</span>
                  </p>
                  <div className="destination-card__footer">
                    <p>From <strong>₹{destination.price.toLocaleString('en-IN')}</strong> / person</p>
                    <Link
                      to={`/destinations/${destination.name.toLowerCase()}`}
                      aria-label={`Explore ${destination.name}`}
                      className="destination-card__arrow"
                    >
                      <ArrowIcon />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="destination-empty">No destinations match your search.</p>
        )}

        {pages > 1 && (
          <nav className="destination-pagination" aria-label="Destination pages">
            {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
              <button
                key={number}
                type="button"
                className={page === number ? 'active' : ''}
                onClick={() => setPage(number)}
                aria-label={`Page ${number}`}
              >
                {number}
              </button>
            ))}
            <button type="button" onClick={() => setPage((current) => Math.min(pages, current + 1))} aria-label="Next page">
              <ArrowIcon />
            </button>
          </nav>
        )}
      </div>
    </section>
  )
}