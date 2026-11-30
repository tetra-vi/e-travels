import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'

const AUTOPLAY_MS = 5000

/**
 * Testimonials carousel.
 * - CSS scroll-snap track, so touch swipe and trackpad scrolling work natively
 * - Prev/next arrows and page dots
 * - Autoplays and loops; pauses on hover, keyboard focus, when off-screen,
 *   and never autoplays for users who prefer reduced motion
 */
export default function TestimonialsCarousel({ items }) {
  const trackRef = useRef(null)
  const rootRef = useRef(null)
  const [page, setPageState] = useState(0)
  const pageRef = useRef(0)
  const setPage = useCallback((p) => {
    pageRef.current = p
    setPageState(p)
  }, [])
  const [pages, setPages] = useState(1)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)

  // How many cards fit in one view, and which page we're on.
  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track || !track.children.length) return
    const card = track.children[0]
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    const step = card.getBoundingClientRect().width + gap
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step))
    const total = Math.max(1, Math.ceil(items.length / perView))
    setPages(total)
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
    setPage(atEnd ? total - 1 : Math.min(total - 1, Math.round(track.scrollLeft / (step * perView))))
  }, [items.length, setPage])

  useEffect(() => {
    measure()
    const track = trackRef.current
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    // Re-read the page only once scrolling settles, so a smooth scroll in
    // progress doesn't fight with arrow/dot clicks.
    let t
    const onScroll = () => {
      clearTimeout(t)
      t = setTimeout(measure, 120)
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(t)
      ro.disconnect()
      track.removeEventListener('scroll', onScroll)
    }
  }, [measure])

  const goTo = useCallback((p) => {
    const track = trackRef.current
    if (!track) return
    const card = track.children[0]
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    const step = card.getBoundingClientRect().width + gap
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step))
    setPage(p) // update immediately so rapid clicks keep advancing
    track.scrollTo({ left: p * perView * step, behavior: 'smooth' })
  }, [setPage])

  // read the ref (not state) so several quick clicks each advance one page
  const next = useCallback(() => goTo(pageRef.current + 1 >= pages ? 0 : pageRef.current + 1), [goTo, pages])
  const prev = () => goTo(pageRef.current - 1 < 0 ? pages - 1 : pageRef.current - 1)

  // Only autoplay while the carousel is on screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(rootRef.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || !visible || reduce || pages < 2) return
    const t = setTimeout(next, AUTOPLAY_MS)
    return () => clearTimeout(t)
  }, [paused, visible, pages, page, next])

  const avg = (items.reduce((s, t) => s + t.rating, 0) / items.length).toFixed(1)

  return (
    <div
      ref={rootRef}
      className="testi-carousel reveal"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setPaused(true)}
      onBlur={(e) => !rootRef.current.contains(e.relatedTarget) && setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Traveller reviews"
    >
      <div className="testi-carousel__head">
        <div>
          <span className="eyebrow">Travellers love EzyTravels</span>
          <h2>Real stories. Happier travellers.</h2>
        </div>
        <div className="testi-carousel__summary">
          <div className="testi-carousel__score">
            <b>{avg}</b>
            <span>
              <span className="testi__stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} name="star" size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <small className="muted">from 12,400+ travellers</small>
            </span>
          </div>
          <div className="testi-carousel__arrows">
            <button type="button" className="round-btn round-btn--lg" onClick={prev} aria-label="Previous reviews">
              <Icon name="chevronLeft" size={20} />
            </button>
            <button type="button" className="round-btn round-btn--lg round-btn--primary" onClick={next} aria-label="Next reviews">
              <Icon name="chevronRight" size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="testi-carousel__track" ref={trackRef} tabIndex={0} aria-live={paused ? 'polite' : 'off'}>
        {items.map((t, i) => (
          <figure key={t.name} className="testi testi--card" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
            <span className="testi__quote" aria-hidden="true">“</span>
            <div className="testi__stars">
              {Array.from({ length: 5 }).map((_, s) => (
                <Icon key={s} name="star" size={15} fill={s < t.rating ? 'currentColor' : 'none'} strokeWidth={s < t.rating ? 0 : 1.6} />
              ))}
            </div>
            <blockquote>{t.text}</blockquote>
            {t.tour && <span className="testi__tour"><Icon name="ticket" size={14} /> {t.tour}</span>}
            <figcaption>
              <span className="avatar" style={{ '--h': (i * 47) % 360 }}>{t.name[0]}</span>
              <span>
                <b>{t.name}</b>
                <small>{t.country}{t.date ? ` · ${t.date}` : ''}</small>
              </span>
              <span className="testi__verified" title="Verified booking"><Icon name="check" size={13} /> Verified</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {pages > 1 && (
        <div className="testi-carousel__dots" role="tablist" aria-label="Choose review page">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === page}
              aria-label={`Page ${i + 1}`}
              className={i === page ? 'on' : ''}
              onClick={() => goTo(i)}
            >
              {i === page && !paused && visible && <span className="dot-progress" key={page} />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
