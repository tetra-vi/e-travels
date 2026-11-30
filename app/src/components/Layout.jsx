import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import { currencies, useStore } from '../context/StoreContext.jsx'
import { contact, whatsappLink } from '../config.js'

export function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label="EzyTravels home">
      <span className="logo__mark">
        <Icon name="plane" size={18} fill="currentColor" strokeWidth={0} />
      </span>
      <span className="logo__text">
        ezy<b>travels</b>
      </span>
    </Link>
  )
}

const links = [
  { to: '/explore', label: 'Things to do' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/explore?category=package', label: 'Packages' },
  { to: '/plan', label: 'Tailor-made' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const { wishlist, cart, currency, setCurrency } = useStore()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const { pathname, search } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const submit = (e) => {
    e.preventDefault()
    navigate(`/explore?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Logo />
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => {
            const isPackages = search.includes('category=package')
            const active =
              l.to === '/explore?category=package'
                ? pathname === '/explore' && isPackages
                : l.to === '/explore'
                  ? pathname === '/explore' && !isPackages
                  : pathname.startsWith(l.to)
            return (
              <Link key={l.label} to={l.to} className={`nav__link ${active ? 'active' : ''}`}>
                {l.label}
              </Link>
            )
          })}
        </nav>
        {pathname !== '/' && (
          <form className="nav__search" onSubmit={submit} role="search">
            <label htmlFor="nav-q" className="nav__search-btn" title="Search">
              <Icon name="search" size={18} />
            </label>
            <input id="nav-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tours, places…" aria-label="Search" />
          </form>
        )}
        <div className="nav__actions">
          <label className="nav__currency">
            <Icon name="globe" size={18} />
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} aria-label="Currency">
              {Object.keys(currencies).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
            <Icon name="heart" />
            {wishlist.length > 0 && <span className="dot">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="icon-btn" aria-label="Cart">
            <Icon name="cart" />
            {cart.length > 0 && <span className="dot">{cart.length}</span>}
          </Link>
          <Link to="/account" className={`icon-btn ${pathname === '/account' ? 'is-active' : ''}`} aria-label="My trips" title="My trips">
            <Icon name="user" />
          </Link>
          <Link to="/plan" className="btn btn--primary btn--sm nav__cta">
            Plan my trip <Icon name="arrow" size={16} />
          </Link>
          <button className="icon-btn nav__burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            <Icon name={open ? 'x' : 'menu'} />
          </button>
        </div>
      </div>
      {open && (
        <div className="nav__drawer">
          {links.map((l) => (
            <Link key={l.label} to={l.to}>
              {l.label}
            </Link>
          ))}
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/account">My trips</Link>
          <Link to="/cart">Cart</Link>
        </div>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>Day trips, safaris and round tours in Sri Lanka, booked and run by a small team in Colombo.</p>
          <div className="footer__social">
            {[
              ['instagram', 'Instagram', '#'],
              ['facebook', 'Facebook', '#'],
              ['youtube', 'YouTube', '#'],
              ['whatsapp', 'WhatsApp', whatsappLink()],
            ].map(([icon, label, href]) => (
              <a key={icon} href={href} className={`social social--${icon}`} aria-label={label} target="_blank" rel="noopener noreferrer">
                <Icon name={icon} size={18} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/explore">All experiences</Link>
          <Link to="/explore?category=package">Holiday packages</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/plan">Tailor-made trips</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact us</Link>
          <a href="#">Become a partner</a>
          <a href="#">Careers</a>
          <a href="#">Travel blog</a>
        </div>
        <div>
          <h4>Support</h4>
          <a href="#">Help centre</a>
          <a href="#">Cancellation policy</a>
          <a href="#">Visa & ETA info</a>
          <a href={`tel:${contact.phone}`}><Icon name="phone" size={14} /> {contact.phoneDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={14} /> WhatsApp us</a>
          <a href={`mailto:${contact.email}`}><Icon name="mail" size={14} /> {contact.email}</a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} EzyTravels (Pvt) Ltd. All rights reserved.</span>
        <span>
          <a href="#">Privacy</a> · <a href="#">Terms</a> · Photos: Wikimedia Commons contributors (CC BY / BY-SA / CC0 / FAL)
        </span>
      </div>
    </footer>
  )
}

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
