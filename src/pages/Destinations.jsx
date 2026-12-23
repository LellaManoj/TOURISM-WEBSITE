import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import destinationHero from '../assets/destination-hero.png'
import DestinationCard from '../components/DestinationCard'
import { destinations } from '../data/destinations'
import '../styles/Destinations.css'

const categories = ['All', 'Beach', 'Mountain', 'Heritage', 'City']
const regions = ['All regions', 'India', 'International']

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
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeRegion, setActiveRegion] = useState('All regions')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return destinations.filter((item) => {
      const categoryMatches = activeCategory === 'All' || item.category === activeCategory
      const regionMatches = activeRegion === 'All regions' || item.region === activeRegion
      const searchMatches =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.location.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized)
      return categoryMatches && regionMatches && searchMatches
    })
  }, [activeCategory, activeRegion, query])

  const perPage = 10
  const pages = Math.max(1, Math.ceil(filtered.length / perPage))
  const visible = filtered.slice((page - 1) * perPage, page * perPage)

  function chooseCategory(category) {
    setActiveCategory(category)
    setPage(1)
  }

  function chooseRegion(region) {
    setActiveRegion(region)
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
          <div className="destination-filter" role="group" aria-label="Filter by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? 'active' : ''}
                onClick={() => chooseCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <label className="destination-region">
            <span>Region</span>
            <select value={activeRegion} onChange={(event) => chooseRegion(event.target.value)} aria-label="Filter by region">
              {regions.map((region) => <option key={region} value={region}>{region}</option>)}
            </select>
          </label>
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
              <DestinationCard key={destination.slug} destination={destination} />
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