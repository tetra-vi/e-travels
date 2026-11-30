import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { getTour, getDestination } from '../data/catalog.js'
import { whatsappLink } from '../config.js'

const DAY = 86400000
const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
const fmtShort = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

/** What to pack, by tour category. */
const packing = {
  culture: 'Clothes that cover shoulders and knees for temples, and socks for hot stone floors.',
  wildlife: 'Binoculars, a light jacket for the early start, and neutral-coloured clothes.',
  beach: 'Reef-safe sunscreen, a hat and a change of clothes.',
  hills: 'A warm layer. It gets cold up there, especially in the morning.',
  adventure: 'Good walking shoes, a head torch and a refillable water bottle.',
  package: 'Passport, your ETA approval and travel insurance details.',
}

/** Flatten bookings into one entry per tour, with start/end times and a status. */
function toTrips(bookings, now) {
  return bookings.flatMap((b) =>
    b.items.map((item) => {
      const tour = getTour(item.tourId)
      const time = /^\d\d:\d\d$/.test(item.slot) ? item.slot : '08:00'
      const start = new Date(`${item.date}T${time}:00`)
      const end = new Date(start.getTime() + (tour?.durationHours ?? 8) * 3600000)
      let status = 'upcoming'
      if (item.cancelledAt) status = 'cancelled'
      else if (now >= end) status = 'past'
      else if (now >= start) status = 'ongoing'
      return { ...item, booking: b, tour, start, end, status }
    }),
  )
}

function countdown(start, now) {
  const days = Math.ceil((start - now) / DAY)
  if (days <= 0) return 'today'
  if (days === 1) return 'tomorrow'
  return `in ${days} days`
}

function calendarFile(trip) {
  const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//EzyTravels//My trips//EN', 'BEGIN:VEVENT',
    `UID:${trip.booking.ref}-${trip.key}@ezytravels.lk`,
    `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(trip.start)}`, `DTEND:${stamp(trip.end)}`,
    `SUMMARY:${trip.title}`,
    `DESCRIPTION:Booking ${trip.booking.ref}. Pickup: ${trip.booking.traveller.pickup || 'to be confirmed'}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `${trip.booking.ref}.ics` })
  a.click()
  URL.revokeObjectURL(url)
}

const tabs = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'ongoing', label: 'On now' },
  { id: 'past', label: 'Past' },
  { id: 'cancelled', label: 'Cancelled' },
]

const statusLabel = { upcoming: 'Confirmed', ongoing: 'On now', past: 'Completed', cancelled: 'Cancelled' }

export default function Account() {
  const { bookings, profile, setProfile, cancelBooking, clearSamples, price } = useStore()
  const [now, setNow] = useState(() => new Date())
  const [editing, setEditing] = useState(false)

  // keep statuses and countdowns fresh if the page stays open
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000)
    return () => clearInterval(t)
  }, [])

  const trips = useMemo(() => toTrips(bookings, now), [bookings, now])
  const groups = useMemo(() => {
    const g = { upcoming: [], ongoing: [], past: [], cancelled: [] }
    trips.forEach((t) => g[t.status].push(t))
    g.upcoming.sort((a, b) => a.start - b.start)
    g.ongoing.sort((a, b) => a.start - b.start)
    g.past.sort((a, b) => b.start - a.start)
    return g
  }, [trips])

  const [tab, setTab] = useState(() => (groups.ongoing.length ? 'ongoing' : 'upcoming'))
  const next = groups.ongoing[0] ?? groups.upcoming[0]
  const hasSamples = bookings.some((b) => b.sample)
  const name = profile ? `${profile.firstName} ${profile.lastName}`.trim() : ''
  const initials = name ? name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase() : null
  const spent = trips.filter((t) => t.status !== 'cancelled').reduce((s, t) => s + t.total, 0)

  const reminders = useMemo(() => {
    const out = []
    groups.ongoing.forEach((t) => out.push({ icon: 'bolt', tone: 'hot', text: <>You’re on <b>{t.tour?.title ?? t.title}</b> right now. Your guide’s number is in the confirmation email.</> }))
    groups.upcoming.forEach((t) => {
      const days = Math.ceil((t.start - now) / DAY)
      if (days > 14) return
      out.push({ icon: 'calendar', tone: days <= 2 ? 'hot' : '', text: <><b>{t.tour?.title ?? t.title}</b> starts {countdown(t.start, now)}, {fmtShort(t.start)}{/^\d/.test(t.slot) ? ` at ${t.slot}` : ''}.</> })
      if (days <= 2) out.push({ icon: 'clock', text: <>Your driver will message you on WhatsApp the evening before with the exact pickup time.</> })
      if (!t.booking.traveller.pickup) out.push({ icon: 'pin', tone: 'warn', text: <>Add your hotel for <b>{t.tour?.title ?? t.title}</b> so we know where to pick you up.</> })
      const tip = packing[t.tour?.category]
      if (tip && days <= 7) out.push({ icon: 'suitcase', text: <><b>What to bring</b> for {getDestination(t.tour.destination)?.name ?? 'this trip'}: {tip}</> })
    })
    groups.past.slice(0, 1).forEach((t) => {
      if ((now - t.end) / DAY < 30) out.push({ icon: 'star', text: <>How was <b>{t.tour?.title ?? t.title}</b>? A quick review helps other travellers.</> })
    })
    return out
  }, [groups, now])

  const onCancel = (trip) => {
    if (window.confirm(`Cancel ${trip.title} on ${fmtDate(trip.start)}?\n\n${trip.tour?.freeCancel ? 'This one has free cancellation up to 24 hours before.' : 'This tour is non-refundable.'}`)) {
      cancelBooking(trip.booking.ref, trip.key)
    }
  }

  return (
    <div className="page">
      <div className="container">
        <header className="profile-head">
          <span className="avatar">{initials ?? <Icon name="user" size={26} />}</span>
          <div className="profile-head__text">
            <span className="eyebrow">My trips</span>
            <h1>{name ? `Hi, ${profile.firstName}` : 'Your trips'}</h1>
            <p className="muted">{profile?.email ?? 'Your details are saved here after your first booking.'}</p>
          </div>
          <div className="profile-stats">
            <div><b>{trips.filter((t) => t.status !== 'cancelled').length}</b><span>Trips booked</span></div>
            <div><b>{groups.upcoming.length + groups.ongoing.length}</b><span>Coming up</span></div>
            <div><b>{groups.past.length}</b><span>Completed</span></div>
            <div><b>{price(spent)}</b><span>Total spent</span></div>
          </div>
        </header>

        {hasSamples && (
          <div className="notice profile-notice">
            <Icon name="sparkle" size={18} />
            <span>Some of these are sample trips so you can see how this page works. New bookings you make will show up here too.</span>
            <button className="link-btn" onClick={clearSamples}>Remove samples</button>
          </div>
        )}

        {next && (
          <section className="next-trip">
            <img src={next.image} alt="" />
            <div className="next-trip__body">
              <span className={`badge ${next.status === 'ongoing' ? 'badge--live' : ''}`}>
                {next.status === 'ongoing' ? 'Happening now' : `Next trip · ${countdown(next.start, now)}`}
              </span>
              <h2>{next.tour?.title ?? next.title}</h2>
              <ul className="next-trip__meta">
                <li><Icon name="calendar" size={16} /> {fmtDate(next.start)}{next.tour?.isPackage ? ` to ${fmtDate(next.end)}` : ` · ${next.slot}`}</li>
                <li><Icon name="pin" size={16} /> Pickup: {next.booking.traveller.pickup || 'not added yet'}</li>
                <li><Icon name="ticket" size={16} /> {next.booking.ref}</li>
              </ul>
            </div>
            {next.status === 'upcoming' && <Countdown start={next.start} now={now} />}
          </section>
        )}

        <div className="account">
          <div>
            <div className="trip-tabs" role="tablist">
              {tabs.map((t) => (
                <button key={t.id} role="tab" aria-selected={tab === t.id} className={`chip ${tab === t.id ? 'chip--on' : ''}`} onClick={() => setTab(t.id)}>
                  {t.label} <span className="trip-tabs__n">{groups[t.id].length}</span>
                </button>
              ))}
            </div>

            {groups[tab].length ? (
              <div className="trip-list">
                {groups[tab].map((t) => (
                  <TripCard key={t.booking.ref + t.key} trip={t} price={price} onCancel={onCancel} />
                ))}
              </div>
            ) : (
              <div className="empty empty--sm">
                <Icon name="suitcase" size={34} />
                <h3>{tab === 'upcoming' ? 'Nothing booked yet' : tab === 'ongoing' ? 'No trip on right now' : tab === 'past' ? 'No past trips yet' : 'No cancellations'}</h3>
                {tab === 'upcoming' && <Link to="/explore" className="btn btn--primary btn--sm">Find something to do</Link>}
              </div>
            )}
          </div>

          <aside className="account__side">
            <section className="card side-card">
              <h3><Icon name="bolt" size={18} /> Reminders</h3>
              {reminders.length ? (
                <ul className="reminders">
                  {reminders.map((r, i) => (
                    <li key={i} className={r.tone ? `is-${r.tone}` : ''}>
                      <span className="reminders__icon"><Icon name={r.icon} size={16} /></span>
                      <span>{r.text}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">Nothing for the next two weeks. We’ll put pickup times and packing tips here as your trips get closer.</p>
              )}
            </section>

            <section className="card side-card">
              <div className="side-card__head">
                <h3><Icon name="user" size={18} /> Your details</h3>
                {!editing && <button className="link-btn" onClick={() => setEditing(true)}>Edit</button>}
              </div>
              {editing ? (
                <ProfileForm profile={profile} onSave={(p) => { setProfile(p); setEditing(false) }} onCancel={() => setEditing(false)} />
              ) : profile ? (
                <dl className="details-list">
                  <dt>Name</dt><dd>{name}</dd>
                  <dt>Email</dt><dd>{profile.email}</dd>
                  <dt>WhatsApp</dt><dd>{profile.phone}</dd>
                  <dt>Usual pickup</dt><dd>{profile.pickup || '—'}</dd>
                </dl>
              ) : (
                <p className="muted">Add your name and WhatsApp number so checkout is quicker next time.</p>
              )}
            </section>

            <section className="card side-card side-card--help">
              <h3>Need to change something?</h3>
              <p className="muted">Different date, extra traveller, new hotel? Message us and a real person will sort it out.</p>
              <a className="btn btn--whatsapp btn--block" href={whatsappLink('Hi EzyTravels, I need help with one of my bookings.')} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" size={18} /> Chat on WhatsApp
              </a>
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}

function Countdown({ start, now }) {
  const ms = Math.max(0, start - now)
  const d = Math.floor(ms / DAY)
  const h = Math.floor((ms % DAY) / 3600000)
  const m = Math.floor((ms % 3600000) / 60000)
  return (
    <div className="countdown" aria-label={`Starts in ${d} days ${h} hours`}>
      <div><b>{d}</b><span>days</span></div>
      <div><b>{h}</b><span>hrs</span></div>
      <div><b>{m}</b><span>min</span></div>
    </div>
  )
}

function TripCard({ trip, price, onCancel }) {
  const { booking, tour, status } = trip
  const travellers = `${trip.adults} adult${trip.adults > 1 ? 's' : ''}${trip.children ? `, ${trip.children} child${trip.children > 1 ? 'ren' : ''}` : ''}`
  const canCancel = status === 'upcoming'
  return (
    <article className={`trip trip--${status}`}>
      <img src={trip.image} alt="" />
      <div className="trip__body">
        <div className="trip__top">
          <span className={`status status--${status}`}>{statusLabel[status]}</span>
          <span className="trip__ref">{booking.ref}</span>
        </div>
        <Link to={`/tour/${trip.tourId}`}><h3>{tour?.title ?? trip.title}</h3></Link>
        <ul className="trip__meta muted">
          <li><Icon name="calendar" size={14} /> {fmtDate(trip.start)}{tour?.isPackage ? ` to ${fmtDate(trip.end)}` : ''}</li>
          <li><Icon name="clock" size={14} /> {trip.slot}{tour ? ` · ${tour.duration}` : ''}</li>
          <li><Icon name="users" size={14} /> {travellers}</li>
        </ul>

        <details className="trip__details">
          <summary>Booking details <Icon name="chevronDown" size={16} /></summary>
          <dl className="details-list">
            <dt>Booked on</dt><dd>{fmtDate(booking.createdAt)}</dd>
            <dt>Lead traveller</dt><dd>{booking.traveller.firstName} {booking.traveller.lastName}</dd>
            <dt>Contact</dt><dd>{booking.traveller.email} · {booking.traveller.phone}</dd>
            <dt>Pickup</dt><dd>{booking.traveller.pickup || 'Not added yet'}</dd>
            <dt>Cancellation</dt><dd>{tour?.freeCancel ? 'Free up to 24 hours before' : 'Non-refundable'}</dd>
            {trip.cancelledAt && <><dt>Cancelled on</dt><dd>{fmtDate(trip.cancelledAt)}</dd></>}
            {tour?.includes?.length > 0 && <><dt>Included</dt><dd>{tour.includes.join(', ')}</dd></>}
          </dl>
        </details>
      </div>
      <div className="trip__side">
        <b className="trip__price">{price(trip.total)}</b>
        <div className="trip__actions">
          {(status === 'upcoming' || status === 'ongoing') && (
            <button className="btn btn--ghost btn--sm" onClick={() => calendarFile(trip)}><Icon name="calendar" size={14} /> Add to calendar</button>
          )}
          {status === 'past' && <Link to={`/tour/${trip.tourId}`} className="btn btn--ghost btn--sm"><Icon name="refresh" size={14} /> Book again</Link>}
          {status === 'cancelled' && <Link to={`/tour/${trip.tourId}`} className="btn btn--ghost btn--sm">Book a new date</Link>}
          <a className="btn btn--ghost btn--sm" href={whatsappLink(`Hi EzyTravels, about booking ${booking.ref} (${tour?.title ?? trip.title}).`)} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" size={14} /> Message us
          </a>
          {canCancel && <button className="link-btn link-btn--danger" onClick={() => onCancel(trip)}><Icon name="x" size={14} /> Cancel</button>}
        </div>
      </div>
    </article>
  )
}

function ProfileForm({ profile, onSave, onCancel }) {
  const [f, setF] = useState({ firstName: '', lastName: '', email: '', phone: '', pickup: '', ...profile })
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))
  return (
    <form className="form profile-form" onSubmit={(e) => { e.preventDefault(); onSave(f) }}>
      <div className="form__row">
        <label className="field"><span>First name</span><input required value={f.firstName} onChange={set('firstName')} /></label>
        <label className="field"><span>Last name</span><input required value={f.lastName} onChange={set('lastName')} /></label>
      </div>
      <label className="field"><span>Email</span><input type="email" required value={f.email} onChange={set('email')} /></label>
      <label className="field"><span>WhatsApp</span><input type="tel" value={f.phone} onChange={set('phone')} /></label>
      <label className="field"><span>Usual pickup / hotel</span><input value={f.pickup} onChange={set('pickup')} /></label>
      <div className="profile-form__actions">
        <button className="btn btn--primary btn--sm">Save</button>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
