import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import TourCard, { Stars, WishButton } from '../components/TourCard.jsx'
import { getCategory, getDestination, getTour, tours } from '../data/catalog.js'
import { useStore } from '../context/StoreContext.jsx'
import NotFound from './NotFound.jsx'

const sampleReviews = [
  { name: 'Sophie', country: 'France', date: 'October 2026', rating: 5, text: 'Our guide Kasun was funny and very patient with my mum, who is slow on stairs. Pickup was on time and he stopped for king coconuts on the way back.' },
  { name: 'Daniel', country: 'Canada', date: 'September 2026', rating: 5, text: 'Starting early was the right call. By 10 the crowds had arrived and we were already on our way down.' },
  { name: 'Mei', country: 'Singapore', date: 'August 2026', rating: 4, text: 'Really enjoyed it. Bring a hat and more water than you think you need, as it gets very hot by midday.' },
]

function Stepper({ label, sub, value, min = 0, max = 15, onChange }) {
  return (
    <div className="stepper">
      <span>
        <b>{label}</b>
        <small>{sub}</small>
      </span>
      <div className="stepper__ctrl">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Fewer ${label}`}>−</button>
        <span aria-live="polite">{value}</span>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`More ${label}`}>+</button>
      </div>
    </div>
  )
}

function BookingCard({ tour }) {
  const { price, addToCart } = useStore()
  const navigate = useNavigate()
  const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10)
  const [date, setDate] = useState(tomorrow)
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [slot, setSlot] = useState(tour.isPackage ? 'Private tour' : '08:00')
  const [checked, setChecked] = useState(false)
  const [added, setAdded] = useState(false)

  const childPrice = Math.round(tour.price * 0.6)
  const total = adults * tour.price + children * childPrice
  const slots = tour.isPackage ? ['Private tour', 'Small group'] : ['06:00', '08:00', '13:00']

  const item = { tourId: tour.id, title: tour.title, image: tour.image, date, adults, children, slot, total }

  return (
    <aside className="booking">
      <div className="booking__price">
        <small>From</small>
        {tour.oldPrice && <s>{price(tour.oldPrice)}</s>}
        <b>{price(tour.price)}</b>
        <small>per person</small>
      </div>
      <label className="field">
        <span>Date</span>
        <div className="input-icon">
          <Icon name="calendar" size={16} />
          <input type="date" value={date} min={tomorrow} onChange={(e) => { setDate(e.target.value); setChecked(false) }} />
        </div>
      </label>
      <div className="field">
        <span>Participants</span>
        <div className="booking__people">
          <Stepper label="Adults" sub="Age 12+" value={adults} min={1} onChange={(v) => { setAdults(v); setChecked(false) }} />
          <Stepper label="Children" sub="Age 3–11" value={children} onChange={(v) => { setChildren(v); setChecked(false) }} />
        </div>
      </div>
      <div className="field">
        <span>{tour.isPackage ? 'Tour type' : 'Starting time'}</span>
        <div className="slots">
          {slots.map((s) => (
            <button type="button" key={s} className={`chip ${slot === s ? 'chip--on' : ''}`} onClick={() => setSlot(s)}>{s}</button>
          ))}
        </div>
      </div>

      {!checked ? (
        <button className="btn btn--primary btn--block" onClick={() => setChecked(true)}>Check availability</button>
      ) : (
        <div className="booking__option">
          <p className="ok"><Icon name="check" size={16} /> Available on {new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
          <div className="booking__lines">
            <span>{adults} × Adult</span><span>{price(adults * tour.price)}</span>
            {children > 0 && (<><span>{children} × Child</span><span>{price(children * childPrice)}</span></>)}
            <b>Total</b><b>{price(total)}</b>
          </div>
          <button className="btn btn--primary btn--block" onClick={() => { addToCart(item); navigate('/cart') }}>Book now</button>
          <button className="btn btn--ghost btn--block" onClick={() => { addToCart(item); setAdded(true) }} disabled={added}>
            {added ? <><Icon name="check" size={16} /> Added to cart</> : <><Icon name="cart" size={16} /> Add to cart</>}
          </button>
        </div>
      )}
      <ul className="booking__perks">
        {tour.freeCancel && <li><Icon name="refresh" size={16} /> Free cancellation up to 24 hours before</li>}
        <li><Icon name="calendar" size={16} /> Reserve now & pay later</li>
        <li><Icon name="shield" size={16} /> Secure booking with local support</li>
      </ul>
    </aside>
  )
}

export default function TourDetail() {
  const { id } = useParams()
  const tour = getTour(id)
  const [active, setActive] = useState(0)
  if (!tour) return <NotFound />

  const dest = getDestination(tour.destination)
  const cat = getCategory(tour.category)
  const related = tours.filter((t) => t.id !== tour.id && (t.destination === tour.destination || t.category === tour.category)).slice(0, 4)
  const gallery = tour.gallery.length > 1 ? tour.gallery : [tour.image]

  return (
    <div className="page" key={tour.id}>
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><Icon name="chevronRight" size={14} />
          <Link to={`/destinations/${dest.slug}`}>{dest.name}</Link><Icon name="chevronRight" size={14} />
          <Link to={`/explore?category=${cat.id}`}>{cat.short}</Link>
        </nav>

        <header className="detail-head">
          <div>
            {tour.badges.length > 0 && (
              <div className="detail-head__badges">{tour.badges.map((b) => <span key={b} className="badge badge--soft">{b}</span>)}</div>
            )}
            <h1>{tour.title}</h1>
            <div className="detail-head__meta">
              <Stars rating={tour.rating} count={tour.reviews} />
              <span><Icon name="pin" size={16} /> {dest.name}, {dest.region}</span>
              <span><Icon name="clock" size={16} /> {tour.duration}</span>
            </div>
          </div>
          <WishButton id={tour.id} className="wish--lg" />
        </header>

        <div className={`gallery gallery--${Math.min(gallery.length, 4)}`}>
          <img src={gallery[active]} alt={tour.title} className="gallery__main" />
          {gallery.length > 1 && (
            <div className="gallery__thumbs">
              {gallery.slice(0, 4).map((g, i) => (
                <button key={g} onClick={() => setActive(i)} className={i === active ? 'on' : ''} aria-label={`Show photo ${i + 1}`}>
                  <img src={g} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail">
          <div className="detail__main">
            <p className="lead">{tour.summary}</p>

            <div className="facts">
              {tour.freeCancel && <div><Icon name="refresh" /><span><b>Free cancellation</b><small>Cancel up to 24 hours in advance for a full refund</small></span></div>}
              <div><Icon name="calendar" /><span><b>Reserve now & pay later</b><small>Hold your spot now and pay nearer the time</small></span></div>
              <div><Icon name="clock" /><span><b>Duration {tour.duration}</b><small>Check availability to see starting times</small></span></div>
              <div><Icon name="users" /><span><b>Live tour guide</b><small>English, German, French</small></span></div>
            </div>

            <section className="block">
              <h2>Highlights</h2>
              <ul className="ticks">
                {tour.highlights.map((h) => <li key={h}><Icon name="check" size={18} /> {h}</li>)}
              </ul>
            </section>

            {tour.itinerary.length > 0 && (
              <section className="block">
                <h2>Itinerary</h2>
                <ol className="timeline">
                  {tour.itinerary.map((s) => (
                    <li key={s.time + s.title}>
                      <span className="timeline__time">{s.time}</span>
                      <div>
                        <b>{s.title}</b>
                        {s.text && <p className="muted">{s.text}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section className="block incl">
              <div>
                <h2>Includes</h2>
                <ul className="ticks">{tour.includes.map((i) => <li key={i}><Icon name="check" size={18} /> {i}</li>)}</ul>
              </div>
              <div>
                <h2>Not included</h2>
                <ul className="ticks ticks--no">{tour.excludes.map((i) => <li key={i}><Icon name="x" size={18} /> {i}</li>)}</ul>
              </div>
            </section>

            <section className="block">
              <div className="reviews-head">
                <h2>Customer reviews</h2>
                <div className="score">
                  <b>{tour.rating.toFixed(1)}</b>
                  <span>
                    <span className="stars stars--row">{Array.from({ length: 5 }).map((_, i) => <Icon key={i} name="star" size={16} fill="currentColor" strokeWidth={0} />)}</span>
                    <small className="muted">based on {tour.reviews.toLocaleString('en-US')} reviews</small>
                  </span>
                </div>
              </div>
              <div className="reviews">
                {sampleReviews.map((r) => (
                  <article key={r.name} className="review">
                    <header>
                      <span className="avatar">{r.name[0]}</span>
                      <span><b>{r.name}</b><small className="muted">{r.country} · {r.date}</small></span>
                      <Stars rating={r.rating} />
                    </header>
                    <p>{r.text}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <BookingCard tour={tour} />
        </div>

        {related.length > 0 && (
          <section className="section">
            <div className="section-head"><div><span className="eyebrow">You might also like</span><h2>Similar experiences</h2></div></div>
            <div className="tour-grid">{related.map((t) => <TourCard key={t.id} tour={t} />)}</div>
          </section>
        )}
      </div>
    </div>
  )
}
