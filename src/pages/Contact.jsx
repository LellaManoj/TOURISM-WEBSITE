import { useState } from 'react'
import { Phone, Mail, MapPin, Headphones, Clock, Send, Plane } from 'lucide-react'

const contactCards = [
  { icon: Phone, title: 'Call Us', text: '+91 98765 43210', note: 'Mon - Sat, 9AM - 8PM' },
  { icon: Mail, title: 'Email Us', text: 'hello@m3tourism.com', note: 'We reply within 24 hrs' },
  { icon: MapPin, title: 'Our Office', text: '123 Travel Plaza,', note: 'Bangalore, KA 560001' },
  { icon: Headphones, title: '24/7 Support', text: '+91 98765 43210', note: 'For urgent queries' },
]

function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section className="contact-page">
      <div className="contact-hero">
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Reach out for<br />any queries or travel assistance.</p>
        </div>
        <Plane className="hero-plane" size={70} fill="currentColor" strokeWidth={1.4} />
      </div>

      <div className="contact-cards">
        {contactCards.map(({ icon: Icon, title, text, note }) => (
          <article className="contact-card" key={title}>
            <span className="contact-card-icon"><Icon size={25} fill="currentColor" /></span>
            <div><h3>{title}</h3><p>{text}</p><small>{note}</small></div>
          </article>
        ))}
      </div>

      <div className="contact-content">
        <form className="message-form" onSubmit={(event) => { event.preventDefault(); setSent(true) }}>
          <h2>Send Message</h2>
          <p>Fill out the form below and we'll get back to you shortly.</p>
          <div className="form-grid">
            <input aria-label="Your name" placeholder="Your Name" required />
            <input aria-label="Your email" type="email" placeholder="Your Email" required />
            <input aria-label="Your phone" type="tel" placeholder="Your Phone" />
            <select aria-label="Select query type" defaultValue="">
              <option value="" disabled>Select Query Type</option>
              <option>Holiday Packages</option>
              <option>Hotel Booking</option>
              <option>Flight Booking</option>
              <option>General Query</option>
            </select>
            <textarea aria-label="Your message" placeholder="Your Message" required />
          </div>
          <button className="send-button" type="submit"><Send size={18} /> {sent ? 'Message Sent' : 'Send Message'}</button>
        </form>

        <aside className="location-panel">
          <h2>Our Location</h2>
          <p>Visit us at our office or get directions.</p>
          <ul className="location-list">
            <li><MapPin size={23} fill="currentColor" /><span>123 Travel Plaza,<br />Bangalore, KA 560001</span></li>
            <li><Phone size={21} fill="currentColor" /><span>+91 98765 43210</span></li>
            <li><Mail size={21} fill="currentColor" /><span>hello@m3tourism.com</span></li>
            <li><Clock size={21} fill="currentColor" /><span>Mon - Sat: 9AM - 8PM</span></li>
          </ul>
          <h3>Follow Us</h3>
          <div className="location-social">
            <a className="facebook" href="#facebook" aria-label="Facebook">f</a>
            <a className="instagram" href="#instagram" aria-label="Instagram">◎</a>
            <a className="youtube" href="#youtube" aria-label="YouTube">▶</a>
            <a className="linkedin" href="#linkedin" aria-label="LinkedIn">in</a>
          </div>
        </aside>

        <div className="location-photo" role="img" aria-label="Tropical beach">
          <span>🌴</span>
        </div>
      </div>
    </section>
  )
}

export default Contact