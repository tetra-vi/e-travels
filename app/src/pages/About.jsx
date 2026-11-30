import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { img } from '../data/catalog.js'

export default function About() {
  return (
    <div className="page">
      <div className="container">
        <div className="about">
          <div>
            <span className="eyebrow">About EzyTravels</span>
            <h1>Local experts. Easy bookings. Unforgettable Sri Lanka.</h1>
            <p className="lead">We started EzyTravels to make it simple for visitors to discover the real Sri Lanka — from sunrise on Sigiriya to whale watching off Mirissa — with people who call this island home.</p>
            <p className="muted">Every guide, driver and partner hotel is vetted by our team in Colombo. We support community-run experiences and responsible wildlife tourism, and we’re available around the clock while you travel.</p>
            <div className="stats">
              <div><b>250+</b><small>experiences</small></div>
              <div><b>4.8★</b><small>average rating</small></div>
              <div><b>60+</b><small>licensed guides</small></div>
            </div>
            <Link to="/plan" className="btn btn--primary">Plan a trip with us <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="about__imgs">
            <img src={img('galle-2')} alt="Galle Fort" />
            <img src={img('dambulla')} alt="Golden temple at Dambulla" />
          </div>
        </div>
      </div>
    </div>
  )
}
