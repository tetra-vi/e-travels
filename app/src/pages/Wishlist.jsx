import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import TourCard from '../components/TourCard.jsx'
import { tours } from '../data/catalog.js'
import { useStore } from '../context/StoreContext.jsx'

export default function Wishlist() {
  const { wishlist } = useStore()
  const list = tours.filter((t) => wishlist.includes(t.id))
  return (
    <div className="page">
      <div className="container">
        <div className="page-head">
          <span className="eyebrow">Wishlist</span>
          <h1>Your saved experiences</h1>
        </div>
        {list.length ? (
          <div className="tour-grid">{list.map((t) => <TourCard key={t.id} tour={t} />)}</div>
        ) : (
          <div className="empty">
            <Icon name="heart" size={40} />
            <h3>Nothing saved yet</h3>
            <p className="muted">Tap the heart on any experience to save it for later.</p>
            <Link to="/explore" className="btn btn--primary">Find things to do</Link>
          </div>
        )}
      </div>
    </div>
  )
}
