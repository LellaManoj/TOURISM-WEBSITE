import { useState } from 'react'
import { Link } from 'react-router-dom'
import galleryHero from '../assets/gallery-hero.png'
import '../styles/Gallery.css'

const categories = [
  { name: 'All', icon: 'grid' },
  { name: 'Beaches', icon: 'beach' },
  { name: 'Mountains', icon: 'mountain' },
  { name: 'Cities', icon: 'city' },
  { name: 'Nature', icon: 'nature' },
  { name: 'Adventure', icon: 'adventure' },
  { name: 'Heritage', icon: 'heritage' },
]

const galleryImages = [
  { title: 'Goa', category: 'Beaches', image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=700&q=82' },
  { title: 'Kerala', category: 'Nature', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=82' },
  { title: 'Kashmir', category: 'Mountains', image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=700&q=82' },
  { title: 'Paris', category: 'Cities', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=82' },
  { title: 'Bali', category: 'Beaches', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=82' },
  { title: 'Dubai', category: 'Cities', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=82' },
  { title: 'Santorini', category: 'Heritage', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=700&q=82' },
  { title: 'Ooty', category: 'Nature', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=700&q=82' },
  { title: 'Switzerland', category: 'Adventure', image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=700&q=82' },
  { title: 'Maldives', category: 'Beaches', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=82' },
  { title: 'Thailand', category: 'Adventure', image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=700&q=82' },
  { title: 'Singapore', category: 'Cities', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=700&q=82' },
]

function CategoryIcon({ name }) {
  if (name === 'grid') {
    return <svg viewBox="0 0 24 24"><path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" /></svg>
  }
  if (name === 'mountain') {
    return <svg viewBox="0 0 24 24"><path d="m2 20 7-12 3 5 3-5 7 12H2zm7-12 3 5 3-5 7 12H2l7-12z" /></svg>
  }
  if (name === 'city') {
    return <svg viewBox="0 0 24 24"><path d="M3 21V9h6v12H3zm8 0V3h7v18h-7zm9 0V11h2v10h-2zM5 12h2v2H5zm0 4h2v2H5zm8-10h3v2h-3zm0 4h3v2h-3zm0 4h3v2h-3z" /></svg>
  }
  if (name === 'nature') {
    return <svg viewBox="0 0 24 24"><path d="M20 4C11 4 5 8 5 14c0 3 2 5 5 5 6 0 10-6 10-15zm-9 12c2-5 5-8 9-10-2 5-5 9-9 10z" /></svg>
  }
  if (name === 'adventure') {
    return <svg viewBox="0 0 24 24"><path d="M12 2a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm-2 9h4l4 4-2 7h-2l-1-5-1 5H8l-1-7 3-4z" /></svg>
  }
  if (name === 'heritage') {
    return <svg viewBox="0 0 24 24"><path d="M3 9h18v2H3V9zm2 3h3v7H5v-7zm5 0h3v7h-3v-7zm5 0h3v7h-3v-7zM2 20h20v2H2v-2zM12 3l8 4H4l8-4z" /></svg>
  }
  return <svg viewBox="0 0 24 24"><path d="M3 17c4-2 7 1 11-2 3-2 5-2 7-1v4H3v-1zm3-9 2 4-3 2H3l3-6zm11-3c2 2 3 4 3 6l-4-1 1-5z" /></svg>
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [visibleCount, setVisibleCount] = useState(8)
  const [favorites, setFavorites] = useState([])

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((item) => item.category === activeCategory)

  const visibleImages = filteredImages.slice(0, visibleCount)

  function toggleFavorite(title) {
    setFavorites((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title]
    )
  }

  return (
    <main className="gallery-page">
      <section
        className="gallery-hero"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(11,88,178,.78), rgba(32,152,220,.18)), url(${galleryHero})` }}
      >
        <div className="gallery-hero__content">
          <h1>Our Gallery</h1>
          <p>Explore the beauty of the world through our journey.</p>
          <span />
        </div>
      </section>

      <div className="gallery-body">
        <nav className="gallery-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3V11z" /></svg>
            Home
          </Link>
          <span>›</span>
          <strong>Gallery</strong>
        </nav>

        <div className="gallery-filters" role="group" aria-label="Gallery categories">
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              className={activeCategory === category.name ? 'active' : ''}
              onClick={() => {
                setActiveCategory(category.name)
                setVisibleCount(8)
              }}
            >
              <CategoryIcon name={category.icon} />
              {category.name}
            </button>
          ))}
        </div>

        <section className="gallery-grid" aria-label="Travel gallery">
          {visibleImages.map((item) => (
            <article className="gallery-card" key={item.title}>
              <img src={item.image} alt={`${item.title} travel view`} />
              <button
                type="button"
                className={`gallery-card__favorite ${favorites.includes(item.title) ? 'active' : ''}`}
                aria-label={`${favorites.includes(item.title) ? 'Remove' : 'Add'} ${item.title} ${favorites.includes(item.title) ? 'from' : 'to'} favorites`}
                onClick={() => toggleFavorite(item.title)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
                </svg>
              </button>
              <Link className="gallery-card__location" to={`/destinations/${item.title.toLowerCase()}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7 7-13A7 7 0 1 0 5 9c0 6 7 13 7 13zm0-10a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" /></svg>
                {item.title}
              </Link>
            </article>
          ))}
        </section>

        {visibleCount < filteredImages.length && (
          <div className="gallery-load-more">
            <button type="button" onClick={() => setVisibleCount((count) => count + 4)}>
              Load More
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6" /></svg>
            </button>
          </div>
        )}
      </div>
    </main>
  )
}