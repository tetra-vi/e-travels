import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { categories, destinations, img } from '../data/catalog.js'

const budgets = ['Budget', 'Comfort (3–4★)', 'Luxury (5★ & boutique)']

export default function PlanTrip() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', country: '', arrival: '', nights: 7, adults: 2, children: 0,
    interests: ['culture', 'beach'], places: [], budget: budgets[1], notes: '',
  })
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const toggle = (k, v) => setForm((f) => ({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] }))

  if (sent) {
    return (
      <div className="page">
        <div className="container narrow">
          <div className="success">
            <span className="success__icon"><Icon name="check" size={34} /></span>
            <h1>Thanks, {form.name.split(' ')[0] || 'and welcome'}.</h1>
            <p className="lead">We’ll email a first draft of your trip to <b>{form.email}</b>, usually within a day.</p>
            <Link to="/explore" className="btn btn--primary">Browse day trips while you wait <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="container plan">
        <div className="plan__intro">
          <span className="eyebrow">Tailor-made trips</span>
          <h1>Tell us what you’d like, and we’ll plan it.</h1>
          <p className="lead">Fill in what you can. We’ll come back with a day-by-day plan with hotels, a driver and things to do. You don’t pay anything until you’re happy with it.</p>
          <ul className="plan__steps">
            <li><span>1</span><div><b>Tell us the basics</b><small>When you’re coming and what you like</small></div></li>
            <li><span>2</span><div><b>Get a plan back</b><small>Usually within a day. Change it as much as you like</small></div></li>
            <li><span>3</span><div><b>Pay a deposit</b><small>We book everything and send you the details</small></div></li>
          </ul>
          <img src={img('tea-picking')} alt="Tea plantation in Nuwara Eliya" className="plan__img" />
        </div>

        <form className="card form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <h3>Trip details</h3>
          <div className="form__row">
            <label className="field"><span>Arrival date</span><input type="date" required value={form.arrival} onChange={(e) => set('arrival', e.target.value)} /></label>
            <label className="field"><span>Nights</span><input type="number" min={2} max={60} value={form.nights} onChange={(e) => set('nights', +e.target.value)} /></label>
          </div>
          <div className="form__row">
            <label className="field"><span>Adults</span><input type="number" min={1} max={30} value={form.adults} onChange={(e) => set('adults', +e.target.value)} /></label>
            <label className="field"><span>Children</span><input type="number" min={0} max={20} value={form.children} onChange={(e) => set('children', +e.target.value)} /></label>
          </div>

          <div className="field">
            <span>Interests</span>
            <div className="slots">
              {categories.filter((c) => c.id !== 'package').map((c) => (
                <button type="button" key={c.id} className={`chip ${form.interests.includes(c.id) ? 'chip--on' : ''}`} onClick={() => toggle('interests', c.id)}>
                  <Icon name={c.icon} size={16} /> {c.short}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <span>Places you’d love to see</span>
            <div className="slots">
              {destinations.map((d) => (
                <button type="button" key={d.slug} className={`chip ${form.places.includes(d.slug) ? 'chip--on' : ''}`} onClick={() => toggle('places', d.slug)}>{d.name}</button>
              ))}
            </div>
          </div>
          <div className="field">
            <span>Accommodation style</span>
            <div className="seg">
              {budgets.map((b) => (
                <button type="button" key={b} className={form.budget === b ? 'on' : ''} onClick={() => set('budget', b)}>{b}</button>
              ))}
            </div>
          </div>

          <h3>Your details</h3>
          <label className="field"><span>Full name</span><input required value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Jane Doe" /></label>
          <div className="form__row">
            <label className="field"><span>Email</span><input type="email" required value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="you@example.com" /></label>
            <label className="field"><span>Country</span><input value={form.country} onChange={(e) => set('country', e.target.value)} placeholder="United Kingdom" /></label>
          </div>
          <label className="field"><span>Anything else?</span><textarea rows={4} value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="e.g. It’s our honeymoon, we don’t eat meat, and we really want to see a leopard" /></label>
          <button className="btn btn--primary btn--block">Send my request <Icon name="arrow" size={16} /></button>
          <small className="muted center">We only use your details to plan your trip.</small>
        </form>
      </div>
    </div>
  )
}
