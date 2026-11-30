import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function NotFound() {
  return (
    <div className="page">
      <div className="container">
        <div className="empty">
          <Icon name="compass" size={44} />
          <h1>We can’t find that page</h1>
          <p className="muted">It may have moved, or the link might be wrong.</p>
          <Link to="/" className="btn btn--primary">Back to home</Link>
        </div>
      </div>
    </div>
  )
}
