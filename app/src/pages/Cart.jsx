import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'

const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

export default function Cart() {
  const { cart, removeFromCart, clearCart, price } = useStore()
  const [step, setStep] = useState('cart') // cart | details | done
  const [ref, setRef] = useState('')
  const total = cart.reduce((s, i) => s + i.total, 0)

  if (step === 'done') {
    return (
      <div className="page">
        <div className="container narrow">
          <div className="success">
            <span className="success__icon"><Icon name="check" size={34} /></span>
            <h1>Booking confirmed!</h1>
            <p className="lead">Your reference is <b>{ref}</b>. E-tickets and pickup details are on their way to your inbox.</p>
            <Link to="/explore" className="btn btn--primary">Keep exploring <Icon name="arrow" size={16} /></Link>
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
            <p className="muted">Add tours and activities to book them together.</p>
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
              <form id="details" className="card form" onSubmit={(e) => { e.preventDefault(); setRef('EZY-' + Math.random().toString(36).slice(2, 8).toUpperCase()); clearCart(); setStep('done') }}>
                <h3>Lead traveller</h3>
                <div className="form__row">
                  <label className="field"><span>First name</span><input required /></label>
                  <label className="field"><span>Last name</span><input required /></label>
                </div>
                <div className="form__row">
                  <label className="field"><span>Email</span><input type="email" required /></label>
                  <label className="field"><span>Phone (WhatsApp)</span><input type="tel" required /></label>
                </div>
                <label className="field"><span>Hotel / pickup location in Sri Lanka</span><input placeholder="Optional — you can add this later" /></label>
                <div className="notice">
                  <Icon name="shield" size={18} />
                  <span>Payment is a demo in this preview — no card details are collected. Your booking will be held and paid later.</span>
                </div>
              </form>
            )}
          </div>
          <aside className="card summary">
            <h3>Order summary</h3>
            {cart.map((i) => (
              <div key={i.key} className="summary__line"><span>{i.title}</span><span>{price(i.total)}</span></div>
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
              <li><Icon name="headset" size={16} /> 24/7 on-island support</li>
            </ul>
          </aside>
        </div>
      </div>
    </div>
  )
}
