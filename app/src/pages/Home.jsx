import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import SearchBar from '../components/SearchBar.jsx'
import TourCard, { Stars } from '../components/TourCard.jsx'
import { categories, destinations, testimonials, tours } from '../data/catalog.js'
import { useStore } from '../context/StoreContext.jsx'
import ContactSection from '../components/ContactSection.jsx'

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
              Discover the island <span className="accent">worth remembering.</span>
            </h1>
            <p className="lead">
              Book hand-picked tours, safaris and complete holiday packages across Sri Lanka — run by trusted local
              experts, with free cancellation on most experiences.
            </p>
            <div className="hero__trust">
              <span><Icon name="shield" size={18} /> Licensed local guides</span>
              <span><Icon name="refresh" size={18} /> Free cancellation</span>
              <span><Icon name="headset" size={18} /> 24/7 on-island support</span>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__window">
              <img src="/img/sigiriya-aerial.jpg" alt="Aerial view of Sigiriya Lion Rock" />
            </div>
            <div className="float-card float-card--top">
              <span className="float-card__icon"><Icon name="plane" size={18} fill="currentColor" strokeWidth={0} /></span>
              <small>Next stop</small>
              <b>Sigiriya Lion Rock</b>
            </div>
            <div className="float-card float-card--bottom">
              <img src="/img/leopard.jpg" alt="" />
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
            eyebrow="Travel your way"
            title="What kind of trip are you dreaming of?"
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
            eyebrow="Popular destinations"
            title="Where will you go next?"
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
            eyebrow="Top experiences"
            title="Unforgettable things to do in Sri Lanka"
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
              <img src="/img/train.jpg" alt="Hill country train" />
            </div>
            <div className="feature__body">
              <span className="eyebrow">Featured package</span>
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
                <span className="btn btn--primary">View journey <Icon name="arrow" size={16} /></span>
              </div>
            </div>
          </Link>
          <div className="why reveal" style={{ '--d': '100ms' }}>
            <span className="eyebrow">Why EzyTravels?</span>
            <h3>Travel Sri Lanka without the headache.</h3>
            <div className="why__grid">
              {[
                ['sparkle', 'Curated itineraries'],
                ['shield', 'Trusted local partners'],
                ['headset', 'Personal support'],
                ['calendar', 'Flexible planning'],
                ['leaf', 'Responsible tourism'],
                ['ticket', 'Instant e-tickets'],
              ].map(([i, l]) => (
                <span key={l} className="why__item"><Icon name={i} size={18} /> {l}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS + NEWSLETTER */}
      <section className="section">
        <div className="container split split--wide">
          <div className="panel reveal">
            <span className="eyebrow">Travellers love EzyTravels</span>
            <h3>Real stories. Happier travellers.</h3>
            <div className="testi-grid">
              {testimonials.map((t) => (
                <figure key={t.name} className="testi">
                  <div className="testi__stars">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Icon key={i} name="star" size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <blockquote>“{t.text}”</blockquote>
                  <figcaption>
                    <span className="avatar">{t.name[0]}</span>
                    <span>
                      <b>{t.name}</b>
                      <small>{t.country}</small>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <Newsletter />
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <div className="container">
          <ContactSection compact />
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta reveal">
            <img src="/img/little-adams.jpg" alt="" />
            <div className="cta__content">
              <span className="eyebrow eyebrow--light">Tailor-made holidays</span>
              <h2>Ready for your Sri Lankan journey?</h2>
              <p>Tell us your dates and interests — a local travel designer will craft your perfect itinerary within 24 hours, free of charge.</p>
              <Link to="/plan" className="btn btn--primary">Plan your trip <Icon name="arrow" size={16} /></Link>
            </div>
            <div className="cta__stat">
              <b>12,400+</b>
              <small>happy travellers in 2026</small>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <div className="newsletter reveal" style={{ '--d': '100ms' }}>
      <img src="/img/mirissa.jpg" alt="" />
      <div className="newsletter__body">
        <h3>Your next adventure might be one email away.</h3>
        <p>Seasonal deals, festival calendars and insider guides to Sri Lanka.</p>
        {done ? (
          <p className="newsletter__done"><Icon name="check" size={18} /> You’re on the list — see you in your inbox!</p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email) setDone(true)
            }}
          >
            <Icon name="mail" size={18} />
            <input type="email" required placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
            <button className="round-btn round-btn--primary" aria-label="Subscribe"><Icon name="arrow" size={16} /></button>
          </form>
        )}
        <small>No spam. Just places worth going.</small>
      </div>
    </div>
  )
}
