import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { getDestination } from '../data/catalog.js'

export function Stars({ rating, count, size = 14 }) {
  return (
    <span className="stars">
      <Icon name="star" size={size} fill="currentColor" strokeWidth={0} />
      <b>{rating.toFixed(1)}</b>
      {count != null && <span className="muted">({count.toLocaleString('en-US')})</span>}
    </span>
  )
}

export function WishButton({ id, className = '' }) {
  const { isWished, toggleWish } = useStore()
  const on = isWished(id)
  return (
    <button
      type="button"
      className={`wish ${on ? 'wish--on' : ''} ${className}`}
      aria-label={on ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={on}
      onClick={(e) => {
        e.preventDefault()
        toggleWish(id)
      }}
    >
      <Icon name="heart" size={18} fill={on ? 'currentColor' : 'none'} />
    </button>
  )
}

export default function TourCard({ tour, layout = 'grid', delay = 0 }) {
  const { price } = useStore()
  const dest = getDestination(tour.destination)
  return (
    <Link to={`/tour/${tour.id}`} className={`tour-card tour-card--${layout} reveal`} style={{ '--d': `${delay}ms` }}>
      <div className="tour-card__media">
        <img src={tour.image} alt={tour.title} loading="lazy" />
        <WishButton id={tour.id} />
        {tour.badges[0] && <span className="badge">{tour.badges[0]}</span>}
      </div>
      <div className="tour-card__body">
        <span className="eyebrow eyebrow--muted">
          {tour.isPackage ? 'Multi-day package' : dest?.name} · {tour.duration}
        </span>
        <h3>{tour.title}</h3>
        <div className="tour-card__meta">
          {tour.freeCancel && (
            <span className="perk">
              <Icon name="check" size={14} /> Free cancellation
            </span>
          )}
          {tour.skipLine && (
            <span className="perk">
              <Icon name="bolt" size={14} /> Skip the line
            </span>
          )}
        </div>
        <div className="tour-card__foot">
          <Stars rating={tour.rating} count={tour.reviews} />
          <span className="tour-card__price">
            <small>From</small>
            {tour.oldPrice && <s>{price(tour.oldPrice)}</s>}
            <b>{price(tour.price)}</b>
            <small>per person</small>
          </span>
        </div>
      </div>
    </Link>
  )
}
