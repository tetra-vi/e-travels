import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { whatsappLink } from '../config.js'

/**
 * Scroll reveal: any element with the `reveal` class fades/slides in the first
 * time it enters the viewport. A MutationObserver picks up elements rendered
 * later (route changes, filter results), so pages don't need to register them.
 * Optional `style={{ '--d': '120ms' }}` sets a stagger delay.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target
            el.classList.add('is-in')
            io.unobserve(el)
            // drop the stagger delay once revealed so hover transitions feel instant
            const delay = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0
            setTimeout(() => el.classList.add('is-done'), 750 + delay)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const scan = (root) => {
      if (root.nodeType !== 1) return
      if (root.matches('.reveal:not(.is-in)')) io.observe(root)
      root.querySelectorAll('.reveal:not(.is-in)').forEach((el) => io.observe(el))
    }
    scan(document.body)
    const mo = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach(scan)))
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}

export function WhatsAppButton() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 800)
    return () => clearTimeout(t)
  }, [])
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-fab ${show ? 'wa-fab--in' : ''}`}
      aria-label="Chat with us on WhatsApp"
    >
      <span className="wa-fab__icon">
        <Icon name="whatsapp" size={28} strokeWidth={1.7} />
      </span>
      <span className="wa-fab__label">
        <small>Questions? We reply fast</small>
        Chat on WhatsApp
      </span>
    </a>
  )
}
