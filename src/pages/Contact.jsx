import { useState } from 'react'
import destinationHero from '../assets/destination-hero.png'
import '../styles/Contact.css'

const icons = {
  phone: 'M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.2 1.3.5 2.7.8 4.1.8.7 0 1.3.6 1.3 1.3v3.5c0 .7-.6 1.3-1.3 1.3A18.7 18.7 0 0 1 2 4.7C2 4 2.6 3.4 3.3 3.4h3.5c.7 0 1.3.6 1.3 1.3 0 1.4.3 2.8.8 4.1.1.4.1.9-.2 1.2l-2.1.8z',
  mail: 'M3 5h18v14H3V5zm1.5 2 7.5 6 7.5-6',
  pin: 'M12 22s7-6.7 7-13A7 7 0 1 0 5 9c0 6.3 7 13 7 13zm0-10a3 3 0 1 1 0-6 3 3 0 0 1 0 6z',
  support: 'M4 13v-2a8 8 0 0 1 16 0v2M4 13h3v6H5a1 1 0 0 1-1-1v-5zm16 0h-3v6h2a1 1 0 0 0 1-1v-5zm-3 6c0 2-2 3-5 3',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-13v5l3 2',
  send: 'M3 4l18 8-18 8 3-8-3-8zm3 8h15',
}

function Icon({ name, size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  )
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function submit(event) {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  const contactCards = [
    { icon: 'phone', title: 'Call Us', value: '+91 98765 43210', href: 'tel:+919876543210', note: 'Mon - Sat, 9AM - 8PM' },
    { icon: 'mail', title: 'Email Us', value: 'hello@M3-Tourism.com', href: 'mailto:hello@M3-Tourism.com', note: "We'll reply within 24 hrs" },
    { icon: 'pin', title: 'Our Office', value: '123 Travel Plaza,', note: 'Bangalore, India' },
    { icon: 'support', title: '24/7 Support', value: '+91 98765 43210', href: 'tel:+919876543210', note: 'For urgent queries' },
  ]

  return (
    <main className="contact-page">
        <section
          className="contact-hero"
          style={{ backgroundImage: `linear-gradient(90deg, rgba(4,70,145,.92) 0%, rgba(24,126,205,.45) 58%, rgba(0,0,0,.02) 100%), url(${destinationHero})` }}
        >
          <div className="contact-hero__content">
            <h1>Contact Us</h1>
            <p>We'd love to hear from you. Reach out for<br />any queries or travel assistance.</p>
            <svg className="contact-hero__plane" viewBox="0 0 70 42" aria-hidden="true">
              <path d="M29 19 8 14l-5-4 26 2 11-10 5 1-7 15 22 8-3 4-23-6-4 10-5-1-1-11z" />
            </svg>
          </div>
        </section>

        <section className="contact-body">
          <div className="contact-cards">
            {contactCards.map((card) => (
              <article className="contact-card" key={card.title}>
                <span className="contact-card__icon"><Icon name={card.icon} size={25} /></span>
                <div>
                  <h2>{card.title}</h2>
                  <strong>{card.href ? <a href={card.href}>{card.value}</a> : card.value}</strong>
                  <p>{card.note}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="contact-content">
            <section className="contact-form-card">
              <h2>Send Message</h2>
              <p>Fields marked * are required. This demo shows a confirmation only; no message is sent.</p>
              <form onSubmit={submit} onChange={() => setSubmitted(false)}>
                <div className="contact-form__row">
                  <input name="name" placeholder="Your Name *" aria-label="Your name" autoComplete="name" required />
                  <input name="email" type="email" placeholder="Your Email *" aria-label="Your email" autoComplete="email" required />
                </div>
                <div className="contact-form__row">
                  <input name="phone" type="tel" placeholder="Your Phone (optional)" aria-label="Your phone" autoComplete="tel" />
                  <select name="queryType" defaultValue="" aria-label="Select query type *" required>
                    <option value="" disabled>Select Query Type *</option>
                    <option>Destination Information</option>
                    <option>Package Booking</option>
                    <option>Hotel Booking</option>
                    <option>Travel Support</option>
                  </select>
                </div>
                <textarea name="message" placeholder="Your Message *" aria-label="Your message" required />
                <button type="submit"><Icon name="send" size={18} /> Send Message</button>
                {submitted && <p className="contact-form__success" role="status">Thanks! Your form was submitted successfully. This is a frontend-only confirmation; no message was sent.</p>}
              </form>
            </section>

            <aside className="contact-location">
              <div className="contact-location__details">
                <h2>Our Location</h2>
                <p>Visit us at our office or get directions.</p>
                <ul>
                  <li><span><Icon name="pin" size={18} /></span><div><strong>123 Travel Plaza,</strong><br />Bangalore, KA 560001</div></li>
                  <li><span><Icon name="phone" size={18} /></span><strong><a href="tel:+919876543210">+91 98765 43210</a></strong></li>
                  <li><span><Icon name="mail" size={18} /></span><strong><a href="mailto:hello@M3-Tourism.com">hello@M3-Tourism.com</a></strong></li>
                  <li><span><Icon name="clock" size={18} /></span><strong>Mon - Sat: 9AM - 8PM</strong></li>
                </ul>
                <h3>Follow Us</h3>
                <div className="contact-socials" aria-label="Social media links">
                  {['f', '◎', '▶', 'in', 'X'].map((social, index) => (
                    <a key={social} href="#" aria-label={`Social link ${index + 1}`}>{social}</a>
                  ))}
                </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=82"
                alt="Tropical beach destination"
              />
            </aside>
          </div>
        </section>
    </main>
  )
}
