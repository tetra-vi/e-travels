import { createContext, useContext, useEffect, useMemo, useState } from 'react'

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
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue]
}

export function StoreProvider({ children }) {
  const [wishlist, setWishlist] = usePersisted('ezy.wishlist', [])
  const [cart, setCart] = usePersisted('ezy.cart', [])
  const [currency, setCurrency] = usePersisted('ezy.currency', 'USD')

  const value = useMemo(() => {
    const cur = currencies[currency] ?? currencies.USD
    return {
      wishlist,
      cart,
      currency,
      setCurrency,
      isWished: (id) => wishlist.includes(id),
      toggleWish: (id) =>
        setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
      addToCart: (item) =>
        setCart((c) => [...c, { ...item, key: `${item.tourId}-${Date.now()}` }]),
      removeFromCart: (key) => setCart((c) => c.filter((i) => i.key !== key)),
      clearCart: () => setCart([]),
      price: (usd) => {
        const n = Math.round(usd * cur.rate)
        return `${cur.symbol}${n.toLocaleString('en-US')}`
      },
    }
  }, [wishlist, cart, currency, setWishlist, setCart, setCurrency])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => useContext(StoreContext)
