import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getTour } from '../data/catalog.js'

const StoreContext = createContext(null)

export const currencies = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  AUD: { symbol: 'A$', rate: 1.52 },
}

function usePersisted(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : typeof initial === 'function' ? initial() : initial
    } catch {
      return typeof initial === 'function' ? initial() : initial
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue]
}

const isoDay = (offset) => {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return d.toISOString().slice(0, 10)
}

const sampleItem = (tourId, offset, slot, adults, children = 0) => {
  const t = getTour(tourId)
  return { key: `${tourId}-sample`, tourId, title: t.title, image: t.image, date: isoDay(offset), slot, adults, children, total: t.price * adults + Math.round(t.price * 0.5) * children }
}

/** A few sample trips (dated around today) so My trips isn't empty on a first visit. */
function sampleBookings() {
  const traveller = { firstName: 'Alex', lastName: 'Morgan', email: 'alex@example.com', phone: '+44 7700 900123', pickup: 'Cinnamon Grand, Colombo' }
  const booking = (ref, createdOffset, items) => ({ ref, createdAt: isoDay(createdOffset), status: 'confirmed', sample: true, traveller, items })
  return [
    booking('EZY-S7K2QD', -20, [sampleItem('classic-sri-lanka-7d', -2, 'Private tour', 2)]),
    booking('EZY-M4P9XA', -6, [sampleItem('mirissa-whale-watching', 4, '06:00', 2), sampleItem('yala-leopard-safari', 9, '06:00', 2, 1)]),
    booking('EZY-H3R8TN', -60, [sampleItem('galle-fort-walk', -38, '08:00', 2)]),
  ]
}

export function StoreProvider({ children }) {
  const [wishlist, setWishlist] = usePersisted('ezy.wishlist', [])
  const [cart, setCart] = usePersisted('ezy.cart', [])
  const [currency, setCurrency] = usePersisted('ezy.currency', 'USD')
  const [bookings, setBookings] = usePersisted('ezy.bookings', sampleBookings)
  const [profile, setProfile] = usePersisted('ezy.profile', null)

  const value = useMemo(() => {
    const cur = currencies[currency] ?? currencies.USD
    return {
      wishlist,
      cart,
      currency,
      setCurrency,
      bookings,
      profile,
      setProfile,
      isWished: (id) => wishlist.includes(id),
      toggleWish: (id) =>
        setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
      addToCart: (item) =>
        setCart((c) => [...c, { ...item, key: `${item.tourId}-${Date.now()}` }]),
      removeFromCart: (key) => setCart((c) => c.filter((i) => i.key !== key)),
      clearCart: () => setCart([]),
      addBooking: (booking) => setBookings((b) => [booking, ...b]),
      cancelBooking: (ref, itemKey) =>
        setBookings((list) =>
          list.map((b) =>
            b.ref !== ref ? b : { ...b, items: b.items.map((i) => (i.key === itemKey ? { ...i, cancelledAt: new Date().toISOString() } : i)) },
          ),
        ),
      clearSamples: () => setBookings((b) => b.filter((x) => !x.sample)),
      price: (usd) => {
        const n = Math.round(usd * cur.rate)
        return `${cur.symbol}${n.toLocaleString('en-US')}`
      },
    }
  }, [wishlist, cart, currency, bookings, profile, setWishlist, setCart, setCurrency, setBookings, setProfile])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => useContext(StoreContext)
