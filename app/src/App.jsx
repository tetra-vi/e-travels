import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Navbar, ScrollToTop } from './components/Layout.jsx'
import { WhatsAppButton, useScrollReveal } from './components/Motion.jsx'
import Intro from './components/Intro.jsx'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import TourDetail from './pages/TourDetail.jsx'
import Destinations, { DestinationDetail } from './pages/Destinations.jsx'
import PlanTrip from './pages/PlanTrip.jsx'
import Wishlist from './pages/Wishlist.jsx'
import Cart from './pages/Cart.jsx'
import Account from './pages/Account.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const { pathname } = useLocation()
  useScrollReveal()
  return (
    <>
      <Intro />
      <ScrollToTop />
      <Navbar />
      {/* key on pathname re-triggers the page-enter animation on navigation */}
      <main key={pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/tour/:id" element={<TourDetail />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:slug" element={<DestinationDetail />} />
          <Route path="/plan" element={<PlanTrip />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/account" element={<Account />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
