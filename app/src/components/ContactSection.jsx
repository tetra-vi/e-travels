import { useState } from 'react'
import Icon from './Icon.jsx'
import { contact, whatsappLink } from '../config.js'

const channels = [
  { icon: 'whatsapp', title: 'WhatsApp', value: contact.whatsappDisplay, note: 'Usually replies in minutes', href: whatsappLink(), tone: 'green', external: true },
  { icon: 'phone', title: 'Call us', value: contact.phoneDisplay, note: contact.hours, href: `tel:${contact.phone}`, tone: 'orange' },
  { icon: 'mail', title: 'Email', value: contact.email, note: 'Reply within 24 hours', href: `mailto:${contact.email}`, tone: 'blue' },
  { icon: 'pin', title: 'Visit us', value: 'Colombo office', note: contact.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`, tone: 'purple', external: true },
]

const topics = ['Planning a new trip', 'An existing booking', 'Custom / group tour', 'Partnership', 'Something else']

export default function ContactSection({ compact = false }) {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')

  return (
    <div className={`contact ${compact ? 'contact--compact' : ''}`}>
      <div className="contact__info reveal">
        <span className="eyebrow">Need to know something?</span>
        <h2>Talk to a real local expert.</h2>
        <p className="lead">
          Not sure which tour fits, when to visit, or how to get a visa? Our Colombo-based team answers every question
          personally — no bots, no call centres.
        </p>
        <div className="channels">
          {channels.map((c, i) => (
            <a
              key={c.title}
              href={c.href}
              className={`channel channel--${c.tone} reveal`}
              style={{ '--d': `${i * 70}ms` }}
              {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="channel__icon"><Icon name={c.icon} size={22} /></span>
              <span className="channel__text">
                <small>{c.title}</small>
                <b>{c.value}</b>
                <em>{c.note}</em>
              </span>
              <Icon name="arrow" size={18} className="channel__go" />
            </a>
          ))}
        </div>
      </div>

      <div className="contact__form card reveal" style={{ '--d': '120ms' }}>
        {sent ? (
          <div className="contact__sent">
            <span className="success__icon"><Icon name="check" size={30} /></span>
            <h3>Thanks{name ? `, ${name.split(' ')[0]}` : ''}! Message received.</h3>
            <p className="muted">A travel expert will get back to you within a few hours.</p>
            <button className="btn btn--ghost btn--sm" onClick={() => setSent(false)}>Send another message</button>
          </div>
        ) : (
          <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <div className="contact__form-head">
              <span className="contact__avatars" aria-hidden="true">
                <span>N</span><span>S</span><span>R</span>
              </span>
              <span>
                <b>Send us a message</b>
                <small className="muted"><span className="online-dot" /> 3 experts online now</small>
              </span>
            </div>
            <div className="form__row">
              <label className="field"><span>Your name</span><input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" /></label>
              <label className="field"><span>Email</span><input type="email" required placeholder="you@example.com" /></label>
            </div>
            <label className="field">
              <span>What’s it about?</span>
              <select defaultValue={topics[0]}>{topics.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
            <label className="field"><span>Message</span><textarea required rows={compact ? 3 : 4} placeholder="Tell us your dates, interests or question…" /></label>
            <button className="btn btn--primary btn--block">Send message <Icon name="arrow" size={16} /></button>
          </form>
        )}
      </div>
    </div>
  )
}
