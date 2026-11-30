# EzyTravels

Frontend for **EzyTravels**, a marketplace where inbound travellers book Sri Lanka tours, activities and multi-day holiday packages. It's modelled on GetYourGuide, with a clean light theme based on a design reference the client supplied.

> **Status:** frontend only. Tours, prices and reviews are mock data. Bookings, forms and the newsletter run only in the browser; nothing is sent to a server and no payments are taken.

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) for routing
- Plain CSS with design tokens (`app/src/index.css`). There's no UI framework.
- Font: Plus Jakarta Sans (Google Fonts)

## Getting started

Requires Node.js 20+.

```bash
cd app
npm install
npm run dev       # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build into `app/dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with oxlint |

## Deployment (GitHub Pages)

The site deploys automatically to **https://tetra-vi.github.io/e-travels/** on every push to `main`, using `.github/workflows/deploy.yml`.

One-time setup: in the GitHub repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

How it works:
- The workflow builds `app/` with `BASE_PATH=/<repo-name>/`, so asset, image and router paths include the sub-folder.
- `dist/index.html` is copied to `404.html`, which makes deep links like `/e-travels/tour/yala-leopard-safari` load the app.
- To deploy at a domain root instead (custom domain, Netlify, Vercel…), build without `BASE_PATH`. It defaults to `/`. If the host isn't GitHub Pages, configure its SPA fallback to serve `index.html` for unknown paths.

## Pages

| Route | Page |
|---|---|
| `/` | Home: hero and search, trip types, destinations, top experiences, featured package, reviews, newsletter |
| `/explore` | Search results with filters (destination, duration, price, free cancellation) and sorting. State lives in the URL. |
| `/tour/:id` | Tour or package detail: gallery, highlights, itinerary, inclusions, reviews, booking widget |
| `/destinations`, `/destinations/:slug` | Destination grid and destination pages |
| `/plan` | Tailor-made trip request form |
| `/cart` | Cart → traveller details → confirmation (demo, saves the booking) |
| `/account` | My trips: upcoming / on now / past / cancelled bookings, booking details, reminders, profile |
| `/contact` | "Talk to us" contact channels, message form and FAQs |
| `/wishlist`, `/about` | Saved experiences, company info |

## Project structure

```
.
├── app/                      React application
│   ├── public/img/           Destination photos (see CREDITS.md)
│   └── src/
│       ├── config.js         Contact details: WhatsApp, phone, email, address (placeholders)
│       ├── data/catalog.js   Mock tours, destinations, categories, testimonials
│       ├── context/          StoreContext: wishlist, cart, currency (saved in localStorage)
│       ├── components/       Layout (navbar/footer), TourCard, SearchBar, ContactSection, Motion (scroll reveal, WhatsApp button), Icon
│       ├── pages/            One file per route
│       └── index.css         Design tokens and all styles
├── CREDITS.md                Photo attribution and licences
└── README.md
```

## Connecting a backend later

Everything the UI reads comes from `app/src/data/catalog.js`, and every cart or wishlist change goes through `app/src/context/StoreContext.jsx`. To switch to real data, replace the catalog exports with API calls and swap the `addToCart` / checkout and form `onSubmit` handlers for API requests.

## Images and licensing

The photos come from Wikimedia Commons under CC BY, CC BY-SA, CC0 and Free Art licences. Credit is required. See [CREDITS.md](CREDITS.md), or replace the photos with ones the client owns before launch.
