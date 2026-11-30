import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function NotFound() {
  return (
    <div className="page">
      <div className="container">
        <div className="empty">
          <Icon name="compass" size={44} />
          <h1>Looks like you’ve wandered off the map</h1>
          <p className="muted">The page you’re looking for doesn’t exist.</p>
          <Link to="/" className="btn btn--primary">Back to home</Link>
        </div>
      </div>
    </div>
  )
}
