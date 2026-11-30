import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { contact, whatsappLink } from '../config.js'

const team = [
  { initial: 'N', name: 'Nadeesha' },
  { initial: 'S', name: 'Sahan' },
  { initial: 'R', name: 'Ruwan' },
]

function TeamAvatars() {
  return (
    <span className="team-avatars" aria-hidden="true">
      {team.map((t) => (
        <span key={t.name} title={t.name}>{t.initial}</span>
      ))}
      <i className="team-avatars__online" />
    </span>
  )
}

/** Slim one-row version for the home page. */
export function ContactStrip() {
  return (
    <div className="contact-strip reveal">
      <TeamAvatars />
      <div className="contact-strip__text">
        <h3>Got a question before you book?</h3>
        <p>Nadeesha, Sahan and Ruwan in our Colombo office usually reply within the hour.</p>
      </div>
      <div className="contact-strip__actions">
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
          <Icon name="whatsapp" size={18} /> WhatsApp us
        </a>
        <a href={`tel:${contact.phone}`} className="icon-btn" aria-label={`Call ${contact.phoneDisplay}`} title={contact.phoneDisplay}>
          <Icon name="phone" size={18} />
        </a>
        <a href={`mailto:${contact.email}`} className="icon-btn" aria-label={`Email ${contact.email}`} title={contact.email}>
          <Icon name="mail" size={18} />
        </a>
        <Link to="/contact" className="link-btn contact-strip__more">More ways to reach us</Link>
      </div>
    </div>
  )
}

/** Fuller version for the Contact page: ways to reach us + a short form. */
export default function ContactSection() {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')

  const ways = [
    { icon: 'whatsapp', label: 'WhatsApp', value: contact.whatsappDisplay, href: whatsappLink(), note: 'Fastest. Usually within the hour', external: true },
    { icon: 'phone', label: 'Phone', value: contact.phoneDisplay, href: `tel:${contact.phone}`, note: '8am to 8pm, Sri Lanka time' },
    { icon: 'mail', label: 'Email', value: contact.email, href: `mailto:${contact.email}`, note: 'We reply the same day' },
  ]

  return (
    <div className="contact">
      <div className="contact__info reveal">
        <span className="eyebrow">Contact us</span>
        <h1>Talk to someone who lives here.</h1>
        <p className="lead">
          Ask us anything: which month to go, how long the drive from Kandy to Ella really takes, whether your kids
          will enjoy a safari. We’re a small team in Colombo and we answer every message ourselves.
        </p>
        <ul className="ways">
          {ways.map((w) => (
            <li key={w.label}>
              <a href={w.href} {...(w.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className={`ways__icon ways__icon--${w.icon}`}><Icon name={w.icon} size={20} /></span>
                <span className="ways__text">
                  <b>{w.value}</b>
                  <small>{w.note}</small>
                </span>
                <Icon name="arrow" size={16} className="ways__go" />
              </a>
            </li>
          ))}
        </ul>
        <p className="contact__address"><Icon name="pin" size={16} /> {contact.address}</p>
      </div>

      <div className="contact__form card reveal" style={{ '--d': '100ms' }}>
        {sent ? (
          <div className="contact__sent">
            <span className="success__icon"><Icon name="check" size={30} /></span>
            <h3>Thanks{name ? `, ${name.split(' ')[0]}` : ''}. Got it.</h3>
            <p className="muted">One of us will get back to you shortly, usually the same day.</p>
            <button className="btn btn--ghost btn--sm" onClick={() => setSent(false)}>Send another</button>
          </div>
        ) : (
          <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <div className="contact__form-head">
              <TeamAvatars />
              <span>
                <b>Send us a message</b>
                <small className="muted">We’ll reply by email</small>
              </span>
            </div>
            <div className="form__row">
              <label className="field"><span>Name</span><input required value={name} onChange={(e) => setName(e.target.value)} /></label>
              <label className="field"><span>Email</span><input type="email" required /></label>
            </div>
            <label className="field"><span>Your question</span><textarea required rows={4} placeholder="e.g. We have 10 days in February with two kids. Where should we go?" /></label>
            <button className="btn btn--primary btn--block">Send <Icon name="arrow" size={16} /></button>
          </form>
        )}
      </div>
    </div>
  )
}
