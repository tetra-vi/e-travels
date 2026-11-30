import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import { destinations } from '../data/catalog.js'

export default function SearchBar({ compact = false }) {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState(2)

  const submit = (e) => {
    e.preventDefault()
    const p = new URLSearchParams()
    if (q.trim()) p.set('q', q.trim())
    if (date) p.set('date', date)
    p.set('guests', guests)
    navigate(`/explore?${p}`)
  }

  return (
    <form className={`searchbar ${compact ? 'searchbar--compact' : ''}`} onSubmit={submit} role="search">
      <label className="searchbar__field searchbar__field--grow">
        <Icon name="pin" />
        <span>
          <small>Where to?</small>
          <input
            list="dest-list"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Sigiriya, safari, whale watching…"
          />
          <datalist id="dest-list">
            {destinations.map((d) => (
              <option key={d.slug} value={d.name} />
            ))}
          </datalist>
        </span>
      </label>
      <label className="searchbar__field">
        <Icon name="calendar" />
        <span>
          <small>When</small>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().slice(0, 10)} />
        </span>
      </label>
      <label className="searchbar__field">
        <Icon name="users" />
        <span>
          <small>Travellers</small>
          <select value={guests} onChange={(e) => setGuests(+e.target.value)}>
            {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'adult' : 'adults'}
              </option>
            ))}
          </select>
        </span>
      </label>
      <button className="btn btn--primary searchbar__btn" type="submit">
        <Icon name="search" size={18} /> Search
      </button>
    </form>
  )
}
