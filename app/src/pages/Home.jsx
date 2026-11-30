import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import SearchBar from '../components/SearchBar.jsx'
import TourCard, { Stars } from '../components/TourCard.jsx'
import { categories, destinations, img, testimonials, tours } from '../data/catalog.js'
import { useStore } from '../context/StoreContext.jsx'
import { ContactStrip } from '../components/ContactSection.jsx'
import TestimonialsCarousel from '../components/TestimonialsCarousel.jsx'

function SectionHead({ eyebrow, title, action, children }) {
  return (
    <div className="section-head reveal">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {children}
      </div>
      {action}
    </div>
  )
}

export default function Home() {
  const { price } = useStore()
  const [tab, setTab] = useState('all')
  const featured = tours.find((t) => t.id === 'classic-sri-lanka-7d')
  const top = tours
    .filter((t) => !t.isPackage && (tab === 'all' || t.category === tab))
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 8)

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">Ayubowan · Welcome to Sri Lanka</span>
            <h1>
              Sri Lanka, planned by <span className="accent">people who live here.</span>
            </h1>
            <p className="lead">
              Day trips, safaris and full round tours, run by guides and drivers we’ve worked with for years. Most
              bookings can be cancelled for free up to a day before.
            </p>
            <div className="hero__trust">
              <span><Icon name="shield" size={18} /> Licensed guides</span>
              <span><Icon name="refresh" size={18} /> Free cancellation on most tours</span>
              <span><Icon name="headset" size={18} /> Someone to call while you’re here</span>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__window">
              <img src={img('sigiriya-aerial')} alt="Aerial view of Sigiriya Lion Rock" />
            </div>
            <div className="float-card float-card--top">
              <span className="float-card__icon"><Icon name="plane" size={18} fill="currentColor" strokeWidth={0} /></span>
              <small>Next stop</small>
              <b>Sigiriya Lion Rock</b>
            </div>
            <div className="float-card float-card--bottom">
              <img src={img('leopard')} alt="" />
              <div>
                <b>Yala leopard safari</b>
                <Stars rating={4.7} count={1295} size={12} />
              </div>
            </div>
          </div>
        </div>
        <div className="container hero__search">
          <SearchBar />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Ways to travel"
            title="What are you in the mood for?"
          />
          <div className="cat-grid">
            {categories.map((c, i) => (
              <Link key={c.id} to={`/explore?category=${c.id}`} className="cat-card reveal" style={{ '--d': `${i * 60}ms` }}>
                <span className="cat-card__icon"><Icon name={c.icon} size={26} /></span>
                <span>
                  <b>{c.short}</b>
                  <small>{c.blurb}</small>
                </span>
                <Icon name="chevronRight" size={18} className="cat-card__go" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="section section--panel">
        <div className="container">
          <SectionHead
            eyebrow="Popular places"
            title="Where most people start"
            action={<Link to="/destinations" className="btn btn--ghost btn--sm">All destinations <Icon name="arrow" size={16} /></Link>}
          />
          <div className="dest-row">
            {destinations.slice(0, 5).map((d, i) => (
              <Link key={d.slug} to={`/destinations/${d.slug}`} className="dest-card reveal" style={{ '--d': `${i * 70}ms` }}>
                <img src={d.image} alt={d.name} loading="lazy" />
                <div className="dest-card__body">
                  <span>
                    <b>{d.name}</b>
                    <small>{d.tagline}</small>
                  </span>
                  <span className="round-btn"><Icon name="arrow" size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TOP EXPERIENCES */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Most booked"
            title="What travellers book most"
            action={<Link to="/explore" className="btn btn--ghost btn--sm">See all <Icon name="arrow" size={16} /></Link>}
          />
          <div className="tabs" role="tablist">
            {[{ id: 'all', short: 'All' }, ...categories.filter((c) => c.id !== 'package')].map((c) => (
              <button key={c.id} role="tab" aria-selected={tab === c.id} className={`chip ${tab === c.id ? 'chip--on' : ''}`} onClick={() => setTab(c.id)}>
                {c.short}
              </button>
            ))}
          </div>
          <div className="tour-grid">
            {top.map((t, i) => (
              <TourCard key={t.id} tour={t} delay={(i % 4) * 70} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PACKAGE + WHY */}
      <section className="section">
        <div className="container split">
          <Link to={`/tour/${featured.id}`} className="feature reveal">
            <div className="feature__media">
              <img src={img('train')} alt="Hill country train" />
            </div>
            <div className="feature__body">
              <span className="eyebrow">Our most popular round tour</span>
              <h3>{featured.title}</h3>
              <ul className="feature__facts">
                <li><Icon name="calendar" size={16} /> 7 days / 6 nights</li>
                <li><Icon name="pin" size={16} /> Sigiriya · Kandy · Ella · Yala · Galle</li>
              </ul>
              <p className="muted">{featured.summary}</p>
              <div className="feature__foot">
                <span className="price-lg">
                  <small>From</small> {price(featured.price)} <small>/ person</small>
                </span>
                <span className="btn btn--primary">See the itinerary <Icon name="arrow" size={16} /></span>
              </div>
            </div>
          </Link>
          <div className="why reveal" style={{ '--d': '100ms' }}>
            <span className="eyebrow">Why book with us</span>
            <h3>We sort out the fiddly bits.</h3>
            <div className="why__grid">
              {[
                ['sparkle', 'Routes we’ve driven ourselves'],
                ['shield', 'Guides we know by name'],
                ['headset', 'A real person on WhatsApp'],
                ['calendar', 'Easy date changes'],
                ['leaf', 'Small, local partners'],
                ['ticket', 'Tickets sent by email'],
              ].map(([i, l]) => (
                <span key={l} className="why__item"><Icon name={i} size={18} /> {l}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <TestimonialsCarousel items={testimonials} />
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <div className="container">
          <ContactStrip />
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta reveal">
            <img src={img('little-adams')} alt="" />
            <div className="cta__content">
              <span className="eyebrow eyebrow--light">Tailor-made trips</span>
              <h2>Want a trip built around you?</h2>
              <p>Tell us your dates and what you’re into. We’ll send back a day-by-day plan within a day, and asking costs nothing.</p>
              <Link to="/plan" className="btn btn--primary">Start planning <Icon name="arrow" size={16} /></Link>
            </div>
            <div className="cta__stat">
              <b>12,400+</b>
              <small>travellers hosted this year</small>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
