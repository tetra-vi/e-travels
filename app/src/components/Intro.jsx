import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

const SEEN_KEY = 'ezy.introSeen'
const DURATION = 2600 // ms until the curtain starts lifting
const EXIT = 700 // ms for the curtain to lift
// Flight route. Keep in sync with `offset-path` on .intro__plane in index.css.
const ROUTE = 'M10 120 C 90 120, 110 30, 200 40 S 330 110, 390 22'

function shouldShow() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem(SEEN_KEY)
  } catch {
    return true
  }
}

/**
 * Landing animation shown once per browser session.
 * A plane flies along a dotted route, the logo pops in, then the
 * curtain lifts to reveal the page. Click / key press skips it.
 * While it runs, <html> gets `is-intro` so the hero's own entrance
 * animations wait and play as the curtain lifts.
 */
export default function Intro() {
  const [phase, setPhase] = useState(() => (shouldShow() ? 'play' : 'done'))

  useEffect(() => {
    if (phase === 'done') {
      document.documentElement.classList.remove('is-intro')
      return
    }
    document.documentElement.classList.add('is-intro')
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* private mode: just show it */
    }
    if (phase === 'play') {
      const t = setTimeout(() => setPhase('exit'), DURATION)
      return () => clearTimeout(t)
    }
    if (phase === 'exit') {
      // let the hero start animating as the curtain begins to lift
      const r = setTimeout(() => document.documentElement.classList.remove('is-intro'), 150)
      const t = setTimeout(() => setPhase('done'), EXIT)
      return () => {
        clearTimeout(r)
        clearTimeout(t)
      }
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'play') return
    const skip = () => setPhase('exit')
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      className={`intro ${phase === 'exit' ? 'intro--exit' : ''}`}
      onClick={() => phase === 'play' && setPhase('exit')}
      role="presentation"
      aria-hidden="true"
    >
      <div className="intro__glow" />
      <div className="intro__stage">
        <svg className="intro__route" width="400" height="140" viewBox="0 0 400 140" fill="none">
          <defs>
            <mask id="intro-reveal" maskUnits="userSpaceOnUse">
              <path className="intro__draw" d={ROUTE} stroke="#fff" strokeWidth="8" pathLength="1" />
            </mask>
          </defs>
          <path className="intro__dots" d={ROUTE} mask="url(#intro-reveal)" />
          <circle className="intro__start" cx="10" cy="120" r="5" />
        </svg>
        <span className="intro__plane">
          <Icon name="plane" size={22} fill="currentColor" strokeWidth={0} />
        </span>
        <span className="intro__pin"><Icon name="pin" size={22} /></span>
      </div>

      <div className="intro__brand">
        <span className="intro__mark">
          <Icon name="plane" size={26} fill="currentColor" strokeWidth={0} />
        </span>
        <span className="intro__word">
          {'ezy'.split('').map((c, i) => (
            <span key={i} style={{ '--i': i }}>{c}</span>
          ))}
          <b>
            {'travels'.split('').map((c, i) => (
              <span key={i} style={{ '--i': i + 3 }}>{c}</span>
            ))}
          </b>
        </span>
      </div>
      <p className="intro__tag">Ayubowan. Welcome to Sri Lanka.</p>
      <div className="intro__bar"><span /></div>
    </div>
  )
}
