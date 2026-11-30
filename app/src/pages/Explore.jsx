import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import TourCard from '../components/TourCard.jsx'
import { categories, destinations, getCategory, getDestination, tours } from '../data/catalog.js'
import { useStore } from '../context/StoreContext.jsx'

const durations = [
  { id: 'short', label: 'Up to 4 hours', test: (h) => h <= 4 },
  { id: 'day', label: '4 hours – 1 day', test: (h) => h > 4 && h <= 24 },
  { id: 'multi', label: 'Multi-day', test: (h) => h > 24 },
]

const sorts = {
  recommended: { label: 'Recommended', fn: (a, b) => b.rating * Math.log(b.reviews) - a.rating * Math.log(a.reviews) },
  priceLow: { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  priceHigh: { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  rating: { label: 'Top rated', fn: (a, b) => b.rating - a.rating },
}

export default function Explore() {
  const [params, setParams] = useSearchParams()
  const { price } = useStore()
  const [showFilters, setShowFilters] = useState(false)

  const q = params.get('q') ?? ''
  const cats = params.getAll('category')
  const dests = params.getAll('destination')
  const durs = params.getAll('duration')
  const maxPrice = +(params.get('max') ?? 1200)
  const freeCancel = params.get('free') === '1'
  const sort = params.get('sort') ?? 'recommended'

  const update = (fn) => {
    const next = new URLSearchParams(params)
    fn(next)
    setParams(next, { replace: true })
  }
  const toggleMulti = (key, value) =>
    update((p) => {
      const all = p.getAll(key)
      p.delete(key)
      ;(all.includes(value) ? all.filter((v) => v !== value) : [...all, value]).forEach((v) => p.append(key, v))
    })

  const results = useMemo(() => {
    const needle = q.toLowerCase()
    return tours
      .filter((t) => {
        if (needle) {
          const hay = `${t.title} ${t.summary} ${getDestination(t.destination)?.name} ${getCategory(t.category)?.name}`.toLowerCase()
          if (!needle.split(/\s+/).every((w) => hay.includes(w))) return false
        }
        if (cats.length && !cats.includes(t.category)) return false
        if (dests.length && !dests.includes(t.destination)) return false
        if (durs.length && !durations.filter((d) => durs.includes(d.id)).some((d) => d.test(t.durationHours))) return false
        if (t.price > maxPrice) return false
        if (freeCancel && !t.freeCancel) return false
        return true
      })
      .sort(sorts[sort]?.fn ?? sorts.recommended.fn)
  }, [q, cats, dests, durs, maxPrice, freeCancel, sort])

  const activeCount = cats.length + dests.length + durs.length + (freeCancel ? 1 : 0) + (maxPrice < 1200 ? 1 : 0)
  const heading = cats.length === 1 ? getCategory(cats[0])?.name : q ? `Results for “${q}”` : 'Things to do in Sri Lanka'

  return (
    <div className="page">
      <div className="container">
        <div className="page-head">
          <span className="eyebrow">Explore</span>
          <h1>{heading}</h1>
          <div className="tabs">
            <button className={`chip ${!cats.length ? 'chip--on' : ''}`} onClick={() => update((p) => p.delete('category'))}>All</button>
            {categories.map((c) => (
              <button key={c.id} className={`chip ${cats.includes(c.id) ? 'chip--on' : ''}`} onClick={() => toggleMulti('category', c.id)}>
                <Icon name={c.icon} size={16} /> {c.short}
              </button>
            ))}
          </div>
        </div>

        <div className="explore">
          <aside className={`filters ${showFilters ? 'filters--open' : ''}`} aria-label="Filters">
            <div className="filters__head">
              <h3>Filters</h3>
              {activeCount > 0 && (
                <button className="link-btn" onClick={() => setParams(q ? { q } : {}, { replace: true })}>Clear all</button>
              )}
              <button className="icon-btn filters__close" onClick={() => setShowFilters(false)} aria-label="Close filters"><Icon name="x" /></button>
            </div>

            <div className="filter-group">
              <h4>Search</h4>
              <div className="input-icon">
                <Icon name="search" size={16} />
                <input value={q} onChange={(e) => update((p) => (e.target.value ? p.set('q', e.target.value) : p.delete('q')))} placeholder="Keyword" />
              </div>
            </div>

            <div className="filter-group">
              <h4>Destination</h4>
              {destinations.map((d) => (
                <label key={d.slug} className="check">
                  <input type="checkbox" checked={dests.includes(d.slug)} onChange={() => toggleMulti('destination', d.slug)} />
                  <span>{d.name}</span>
                  <small>{tours.filter((t) => t.destination === d.slug).length}</small>
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Duration</h4>
              {durations.map((d) => (
                <label key={d.id} className="check">
                  <input type="checkbox" checked={durs.includes(d.id)} onChange={() => toggleMulti('duration', d.id)} />
                  <span>{d.label}</span>
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Max price <b className="filter-val">{price(maxPrice)}</b></h4>
              <input type="range" min={20} max={1200} step={10} value={maxPrice} onChange={(e) => update((p) => p.set('max', e.target.value))} className="range" />
            </div>

            <div className="filter-group">
              <label className="switch">
                <input type="checkbox" checked={freeCancel} onChange={(e) => update((p) => (e.target.checked ? p.set('free', '1') : p.delete('free')))} />
                <span className="switch__track" />
                Free cancellation only
              </label>
            </div>
          </aside>

          <section className="explore__results">
            <div className="results-bar">
              <span><b>{results.length}</b> {results.length === 1 ? 'activity' : 'activities'} found</span>
              <div className="results-bar__right">
                <button className="btn btn--ghost btn--sm filters-toggle" onClick={() => setShowFilters(true)}>
                  <Icon name="filter" size={16} /> Filters {activeCount > 0 && `(${activeCount})`}
                </button>
                <label className="select">
                  Sort by
                  <select value={sort} onChange={(e) => update((p) => p.set('sort', e.target.value))}>
                    {Object.entries(sorts).map(([k, s]) => (
                      <option key={k} value={k}>{s.label}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
            {results.length ? (
              <div className="tour-grid tour-grid--3">
                {results.map((t) => (
                  <TourCard key={t.id} tour={t} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <Icon name="compass" size={40} />
                <h3>No experiences match those filters</h3>
                <p className="muted">Try removing a filter or searching for something else.</p>
                <button className="btn btn--primary" onClick={() => setParams({}, { replace: true })}>Reset filters</button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
