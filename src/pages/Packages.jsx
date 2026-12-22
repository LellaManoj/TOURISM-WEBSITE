
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Packages.css'

const packages = [
  {
    name: 'Goa Beach Escape',
    category: 'Beach Holiday',
    duration: '4 Days / 3 Nights',
    rating: 4.8,
    reviews: 1245,
    price: 12999,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=700&q=82',
    highlights: 'Beach resorts, water sports and sunset cruises',
  },
  {
    name: 'Kerala Backwater Retreat',
    category: 'Nature',
    duration: '5 Days / 4 Nights',
    rating: 4.7,
    reviews: 987,
    price: 14999,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=82',
    highlights: 'Houseboat stay, greenery and traditional cuisine',
  },
  {
    name: 'Kashmir Paradise Tour',
    category: 'Adventure',
    duration: '6 Days / 5 Nights',
    rating: 4.9,
    reviews: 1564,
    price: 18999,
    image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=700&q=82',
    highlights: 'Snow mountains, valleys and scenic stays',
  },
  {
    name: 'Bali Tropical Getaway',
    category: 'International',
    duration: '5 Days / 4 Nights',
    rating: 4.7,
    reviews: 2133,
    price: 39999,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=82',
    highlights: 'Luxury villas, beaches and island experiences',
  },
  {
    name: 'Dubai Luxury Experience',
    category: 'Luxury',
    duration: '5 Days / 4 Nights',
    rating: 4.6,
    reviews: 1876,
    price: 44999,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=82',
    highlights: 'Desert safari, city tours and luxury shopping',
  },
  {
    name: 'Swiss Alpine Holiday',
    category: 'Adventure',
    duration: '7 Days / 6 Nights',
    rating: 4.9,
    reviews: 1102,
    price: 89999,
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=700&q=82',
    highlights: 'Alpine mountains, scenic trains and lakes',
  },
  {
    name: 'Maldives Romantic Escape',
    category: 'Luxury',
    duration: '4 Days / 3 Nights',
    rating: 4.8,
    reviews: 1654,
    price: 59999,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=82',
    highlights: 'Overwater villas, private beaches and relaxation',
  },
  {
    name: 'Thailand Explorer',
    category: 'International',
    duration: '5 Days / 4 Nights',
    rating: 4.7,
    reviews: 1325,
    price: 32999,
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=700&q=82',
    highlights: 'Island hopping, local markets and sightseeing',
  },
  {
    name: 'Paris City Discovery',
    category: 'City Tour',
    duration: '5 Days / 4 Nights',
    rating: 4.8,
    reviews: 2401,
    price: 74999,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=82',
    highlights: 'Eiffel Tower, museums and romantic city walks',
  },
  {
    name: 'Singapore Family Fun',
    category: 'Family',
    duration: '4 Days / 3 Nights',
    rating: 4.9,
    reviews: 1987,
    price: 42999,
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=700&q=82',
    highlights: 'Universal Studios, Gardens by the Bay and city tours',
  },
]

const filters = [
  'All',
  'Beach Holiday',
  'Nature',
  'Adventure',
  'Luxury',
  'International',
  'Family',
]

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

export default function Packages() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()

    return packages.filter((item) => {
      const filterMatches =
        activeFilter === 'All' ||
        item.category === activeFilter

      const searchMatches =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.highlights.toLowerCase().includes(normalized)

      return filterMatches && searchMatches
    })
  }, [activeFilter, query])

  const perPage = 6
  const pages = Math.max(1, Math.ceil(filtered.length / perPage))
  const visible = filtered.slice((page - 1) * perPage, page * perPage)

  function chooseFilter(filter) {
    setActiveFilter(filter)
    setPage(1)
  }

  return (
    <section className="packages-page">
<div className="packages-hero">
        <div className="packages-hero__content">
          <span>TRAVEL YOUR WAY</span>
          <h1>Explore Our<br />Exclusive Packages</h1>
          <p>Discover handpicked holiday experiences designed for unforgettable journeys.</p>
        </div>
      </div>

      <div className="packages-toolbar">
        <div className="packages-toolbar__inner">

          <div className="packages-filter" role="group" aria-label="Filter packages">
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

          <label className="packages-search">
            <SearchIcon />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search holiday packages..."
              aria-label="Search packages"
            />
          </label>

          <button
            type="button"
            className="packages-search__button"
            onClick={() => setPage(1)}
          >
            Search
          </button>

        </div>
      </div>

      <div className="packages-list">

        <div className="packages-list__heading">
          <div>
            <span>FIND YOUR PERFECT GETAWAY</span>
            <h2>Popular Holiday Packages</h2>
            <p>Choose your next adventure from our specially curated packages.</p>
          </div>

          <Link to="/packages">
            View All <ArrowIcon />
          </Link>
        </div>

        {visible.length > 0 ? (
          <div className="packages-grid">

            {visible.map((item) => (
              <article className="package-card" key={item.name}>

                <div className="package-card__image-wrap">
                  <img
                    src={item.image}
                    alt={`${item.name} holiday package`}
                  />

                  <span className="package-card__duration">
                    {item.duration}
                  </span>

                  <button
                    type="button"
                    className="package-card__favorite"
                    aria-label={`Add ${item.name} to favorites`}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
                    </svg>
                  </button>
                </div>

                <div className="package-card__body">

                  <span className="package-card__category">
                    {item.category}
                  </span>

                  <h3>{item.name}</h3>

                  <p className="package-card__highlights">
                    {item.highlights}
                  </p>

                  <p className="package-card__rating">
                    <span aria-hidden="true">★</span>
                    <strong>{item.rating}</strong>
                    <span>({item.reviews.toLocaleString('en-IN')} reviews)</span>
                  </p>

                  <div className="package-card__footer">
                    <p>
                      Starting from
                      <strong>₹{item.price.toLocaleString('en-IN')}</strong>
                      <span>/ person</span>
                    </p>

                    <Link
                      to={`/packages/${item.name.toLowerCase().replaceAll(' ', '-')}`}
                      aria-label={`Explore ${item.name}`}
                      className="package-card__arrow"
                    >
                      <ArrowIcon />
                    </Link>
                  </div>

                </div>
              </article>
            ))}

          </div>
        ) : (
          <p className="packages-empty">
            No packages match your search.
          </p>
        )}

        {pages > 1 && (
          <nav className="packages-pagination" aria-label="Package pages">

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

            <button
              type="button"
              onClick={() => setPage((current) => Math.min(pages, current + 1))}
              disabled={page === pages}
              aria-label="Next page"
            >
              <ArrowIcon />
            </button>

          </nav>
        )}

      </div>
    </section>
  )
}
