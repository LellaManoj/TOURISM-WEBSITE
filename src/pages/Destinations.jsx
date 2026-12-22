import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Heart, ArrowRight } from 'lucide-react'

const destinations = [
  { name: 'Goa', category: 'India Beach', rating: '4.8', reviews: '5k+', price: '12,999', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=85' },
  { name: 'Kerala', category: 'India Heritage', rating: '4.7', reviews: '4k+', price: '14,999', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=85' },
  { name: 'Kashmir', category: 'India Mountain', rating: '4.9', reviews: '3k+', price: '18,999', image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=700&q=85' },
  { name: 'Bali', category: 'International Beach', rating: '4.7', reviews: '3k+', price: '19,999', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=85' },
  { name: 'Dubai', category: 'International Heritage', rating: '4.7', reviews: '5k+', price: '24,999', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=85' },
  { name: 'Switzerland', category: 'International Mountain', rating: '4.9', reviews: '4k+', price: '28,999', image: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=700&q=85' },
  { name: 'Maldives', category: 'International Beach', rating: '4.9', reviews: '3k+', price: '32,999', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=85' },
  { name: 'Thailand', category: 'International Heritage', rating: '4.7', reviews: '3k+', price: '22,999', image: 'https://images.unsplash.com/photo-1504214208698-ea1916a2195a?auto=format&fit=crop&w=700&q=85' },
  { name: 'Paris', category: 'International Heritage', rating: '4.8', reviews: '5k+', price: '26,999', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=85' },
  { name: 'Singapore', category: 'International Beach', rating: '4.7', reviews: '4k+', price: '27,999', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=700&q=85' },
]

const filters = ['All', 'India', 'International', 'Beach', 'Mountain', 'Heritage']

function Destinations() {
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState([])
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return destinations.filter((item) => {
      const matchesFilter =
        activeFilter === 'All' ||
        item.category.toLowerCase().includes(activeFilter.toLowerCase())
      const matchesSearch = !term || item.name.toLowerCase().includes(term)
      return matchesFilter && matchesSearch
    })
  }, [activeFilter, search])

  function toggleFavorite(name) {
    setFavorites((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name]
    )
  }

  return (
    <section className="destinations-page">
      <div className="destinations-hero">
        <div className="destinations-hero-shade" />
        <div className="destinations-hero-content">
          <h1>Discover Amazing<br />Destinations</h1>
          <p>Explore the world's most beautiful places with M3-Tourism.</p>
        </div>
      </div>

      <div className="destination-list-shell">
        <div className="destination-toolbar">
          <div className="destination-filters" role="tablist" aria-label="Destination filters">
            {filters.map((filter) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => setActiveFilter(filter)}
                key={filter}
              >
                {filter}
              </button>
            ))}
          </div>

          <form className="destination-search" onSubmit={(event) => event.preventDefault()}>
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search destinations..."
              aria-label="Search destinations"
            />
          </form>
          <button className="destination-search-button" type="button" onClick={() => setSearch(search.trim())}>Search</button>
        </div>

        <div className="popular-heading">
          <h2>Popular Destinations</h2>
          <button type="button" onClick={() => { setActiveFilter('All'); setSearch('') }}>View All <ArrowRight size={14} /></button>
        </div>

        <div className="destination-card-grid">
          {filtered.map((item) => (
            <article className="destination-card" key={item.name}>
              <div className="destination-card-image">
                <img src={item.image} alt={item.name} />
                <button
                  type="button"
                  className={favorites.includes(item.name) ? 'favorite active' : 'favorite'}
                  aria-label={`${favorites.includes(item.name) ? 'Remove' : 'Add'} ${item.name} favorite`}
                  onClick={() => toggleFavorite(item.name)}
                >
                  <Heart size={16} fill={favorites.includes(item.name) ? 'currentColor' : 'white'} />
                </button>
              </div>
              <div className="destination-card-body">
                <div>
                  <h3>{item.name}</h3>
                  <p className="destination-rating"><span>★</span> {item.rating} <small>({item.reviews} reviews)</small></p>
                  <p className="destination-price">From <strong>₹{item.price}</strong> <small>/ person</small></p>
                </div>
                <button type="button" className="destination-open" aria-label={`View ${item.name}`} onClick={() => navigate(`/destination/${item.name.toLowerCase()}`)}>
                  <ArrowRight size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="no-destinations">No destinations found. Try another search or category.</div>
        )}
      </div>
    </section>
  )
}

export default Destinations