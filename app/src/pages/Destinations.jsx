import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import TourCard from '../components/TourCard.jsx'
import { destinations, getDestination, tours } from '../data/catalog.js'
import NotFound from './NotFound.jsx'

export default function Destinations() {
  return (
    <div className="page">
      <div className="container">
        <div className="page-head">
          <span className="eyebrow">Destinations</span>
          <h1>So much island, so little time.</h1>
          <p className="lead">From ancient rock fortresses to misty tea country and wild southern beaches — pick a place to start exploring.</p>
        </div>
        <div className="dest-grid">
          {destinations.map((d, i) => {
            const count = tours.filter((t) => t.destination === d.slug).length
            return (
              <Link key={d.slug} to={`/destinations/${d.slug}`} className={`dest-tile ${i === 0 ? 'dest-tile--big' : ''}`}>
                <img src={d.image} alt={d.name} loading="lazy" />
                <div className="dest-tile__body">
                  <small>{d.region}</small>
                  <h3>{d.name}</h3>
                  <p>{d.tagline}</p>
                  <span className="pill">{count} {count === 1 ? 'experience' : 'experiences'} <Icon name="arrow" size={14} /></span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function DestinationDetail() {
  const { slug } = useParams()
  const d = getDestination(slug)
  if (!d) return <NotFound />
  const list = tours.filter((t) => t.destination === d.slug)
  const others = destinations.filter((x) => x.slug !== d.slug).slice(0, 4)

  return (
    <div className="page page--flush">
      <section className="dest-hero">
        <img src={d.image} alt={d.name} />
        <div className="container dest-hero__content">
          <nav className="crumbs crumbs--light" aria-label="Breadcrumb">
            <Link to="/">Home</Link><Icon name="chevronRight" size={14} /><Link to="/destinations">Destinations</Link>
          </nav>
          <small>{d.region}</small>
          <h1>{d.name}</h1>
          <p>{d.tagline}</p>
        </div>
      </section>
      <div className="container">
        <div className="dest-intro">
          <p className="lead">{d.description}</p>
          <Link to={`/explore?destination=${d.slug}`} className="btn btn--ghost">Filter all experiences <Icon name="arrow" size={16} /></Link>
        </div>
        <section className="section">
          <div className="section-head"><div><span className="eyebrow">Things to do</span><h2>Top experiences in {d.name}</h2></div></div>
          {list.length ? (
            <div className="tour-grid">{list.map((t) => <TourCard key={t.id} tour={t} />)}</div>
          ) : (
            <div className="empty">
              <p className="muted">New experiences in {d.name} are coming soon. Ask us to include it in a tailor-made trip!</p>
              <Link to="/plan" className="btn btn--primary">Plan a custom trip</Link>
            </div>
          )}
        </section>
        <section className="section">
          <div className="section-head"><div><span className="eyebrow">Keep exploring</span><h2>Nearby & popular</h2></div></div>
          <div className="dest-row dest-row--4">
            {others.map((o) => (
              <Link key={o.slug} to={`/destinations/${o.slug}`} className="dest-card">
                <img src={o.image} alt={o.name} loading="lazy" />
                <div className="dest-card__body">
                  <span><b>{o.name}</b><small>{o.tagline}</small></span>
                  <span className="round-btn"><Icon name="arrow" size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
