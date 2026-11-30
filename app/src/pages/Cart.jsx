import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'

const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

export default function Cart() {
  const { cart, removeFromCart, clearCart, price, profile, setProfile, addBooking } = useStore()
  const [step, setStep] = useState('cart') // cart | details | done
  const [ref, setRef] = useState('')
  const [form, setForm] = useState(() => ({ firstName: '', lastName: '', email: '', phone: '', pickup: '', ...profile }))
  const total = cart.reduce((s, i) => s + i.total, 0)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const confirm = (e) => {
    e.preventDefault()
    const newRef = 'EZY-' + Math.random().toString(36).slice(2, 8).toUpperCase()
    const traveller = { ...form }
    addBooking({ ref: newRef, createdAt: new Date().toISOString(), status: 'confirmed', traveller, items: cart })
    setProfile(traveller)
    setRef(newRef)
    clearCart()
    setStep('done')
  }

  if (step === 'done') {
    return (
      <div className="page">
        <div className="container narrow">
          <div className="success">
            <span className="success__icon"><Icon name="check" size={34} /></span>
            <h1>You’re booked.</h1>
            <p className="lead">Your reference is <b>{ref}</b>. We’ve emailed your tickets and pickup details, and you’ll find everything under My trips.</p>
            <div className="success__actions">
              <Link to="/account" className="btn btn--primary"><Icon name="suitcase" size={16} /> View my trips</Link>
              <Link to="/explore" className="btn btn--ghost">Keep exploring</Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!cart.length) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty">
            <Icon name="cart" size={40} />
            <h3>Your cart is empty</h3>
            <p className="muted">Add a few tours and you can book them all at once.</p>
            <Link to="/explore" className="btn btn--primary">Find things to do</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-head">
          <div className="steps">
            <span className={step === 'cart' ? 'on' : 'done'}>1 · Cart</span>
            <span className={step === 'details' ? 'on' : ''}>2 · Your details</span>
            <span>3 · Confirmation</span>
          </div>
          <h1>{step === 'cart' ? 'Your cart' : 'Who’s travelling?'}</h1>
        </div>
        <div className="checkout">
          <div>
            {step === 'cart' ? (
              <div className="cart-list">
                {cart.map((i) => (
                  <article key={i.key} className="cart-item">
                    <img src={i.image} alt="" />
                    <div>
                      <Link to={`/tour/${i.tourId}`}><h3>{i.title}</h3></Link>
                      <ul className="muted">
                        <li><Icon name="calendar" size={14} /> {fmtDate(i.date)} · {i.slot}</li>
                        <li><Icon name="users" size={14} /> {i.adults} adult{i.adults > 1 ? 's' : ''}{i.children ? `, ${i.children} child${i.children > 1 ? 'ren' : ''}` : ''}</li>
                      </ul>
                    </div>
                    <div className="cart-item__right">
                      <b>{price(i.total)}</b>
                      <button className="link-btn" onClick={() => removeFromCart(i.key)}><Icon name="trash" size={14} /> Remove</button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <form id="details" className="card form" onSubmit={confirm}>
                <h3>Lead traveller</h3>
                <div className="form__row">
                  <label className="field"><span>First name</span><input required autoComplete="given-name" value={form.firstName} onChange={set('firstName')} /></label>
                  <label className="field"><span>Last name</span><input required autoComplete="family-name" value={form.lastName} onChange={set('lastName')} /></label>
                </div>
                <div className="form__row">
                  <label className="field"><span>Email</span><input type="email" required autoComplete="email" value={form.email} onChange={set('email')} /></label>
                  <label className="field"><span>Phone (WhatsApp)</span><input type="tel" required autoComplete="tel" value={form.phone} onChange={set('phone')} /></label>
                </div>
                <label className="field"><span>Hotel / pickup location in Sri Lanka</span><input placeholder="Optional. You can add this later" value={form.pickup} onChange={set('pickup')} /></label>
                <div className="notice">
                  <Icon name="shield" size={18} />
                  <span>This is a demo, so no payment is taken and no card details are asked for.</span>
                </div>
              </form>
            )}
          </div>
          <aside className="card summary">
            <h3>Order summary</h3>
            {cart.map((i) => (
              <div key={i.key} className="summary__line summary__item">
                <span>
                  <span className="summary__title">{i.title}</span>
                  <small className="muted">{fmtDate(i.date)}</small>
                </span>
                <span>{price(i.total)}</span>
              </div>
            ))}
            <div className="summary__line summary__total"><b>Total</b><b>{price(total)}</b></div>
            <small className="muted">All taxes and fees included</small>
            {step === 'cart' ? (
              <button className="btn btn--primary btn--block" onClick={() => setStep('details')}>Go to checkout <Icon name="arrow" size={16} /></button>
            ) : (
              <>
                <button form="details" className="btn btn--primary btn--block">Confirm booking</button>
                <button className="btn btn--ghost btn--block" onClick={() => setStep('cart')}><Icon name="arrowLeft" size={16} /> Back to cart</button>
              </>
            )}
            <ul className="booking__perks">
              <li><Icon name="refresh" size={16} /> Free cancellation on most items</li>
              <li><Icon name="headset" size={16} /> Help on WhatsApp while you travel</li>
            </ul>
          </aside>
        </div>
      </div>
    </div>
  )
}
