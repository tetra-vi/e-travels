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
            <h1>A small team in Colombo, showing people our island.</h1>
            <p className="lead">We started EzyTravels because friends visiting from abroad kept asking us the same things. Which train do we take? Is Yala worth it? Can you find us a driver who won’t rush? So we started booking those trips for them, and then for their friends.</p>
            <p className="muted">We’ve met every guide and driver we work with, and we’ve stayed in the hotels we recommend. We try to use family-run places where we can. While you’re travelling, one of us is always on WhatsApp if something goes wrong.</p>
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
