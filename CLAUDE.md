# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development

Start the frontend dev server (required env flags to avoid webpack host check errors):
```
DANGEROUSLY_DISABLE_HOST_CHECK=true HOST=localhost PORT=3000 npm start > /tmp/frontend.log 2>&1 &
```
App runs at `http://localhost:3000`. All work is in `frontend/` — the root `package.json` is just a yarn workspace wrapper.

Build and test:
```
npm run build          # production build via craco
npm run test           # craco test (React Testing Library)
```

The backend (FastAPI + Motor/MongoDB) is at `backend/server.py` but MongoDB is not installed. **Do not attempt to start or rely on the backend** — menu browsing, cart, and all UI work fine without it. Checkout, ContactForm, and the `/admin` order dashboard all require a running backend and will silently fail without one.

## Architecture

**Single-page app** with two routes: `/` (Home) and `/admin` (order management dashboard).

**All menu data is static** in `frontend/src/data/menu.js` (`RESTAURANT`, `CATEGORIES`, `MENU`, `TOPPING_GROUPS`). No API calls are needed to browse or add to cart.

**Cart** is managed by `CartContext.js` with `localStorage` persistence (`munchys-cart-v1`). Line items are deduplicated by a composite key: `${itemId}__${sortedOptions}__${instructions}`. The context exposes `addItem`, `updateQuantity`, `removeItem`, `clear`, `totals`, and a `flyTrigger` for the add-to-cart animation.

**Home page section order:**
`GlassNav` → `HeroPinned` → `MenuBento` → `FeaturedRail` → `StorySection` → `VisitSection` → `BurgerScrollScene` → `Footer`
Overlays mounted at the bottom of `Home.jsx`: `ItemModal`, `CartSheet`, `CheckoutForm`, `FlyToCart`, `FloatingCartPill`

## Styling conventions

- **Colors**: Use Tailwind aliases (`bg-munchy`, `text-charcoal`, `bg-ivory`, `bg-bone`) — these map to HSL CSS variables in `index.css`. Do not use hardcoded hex/rgb for brand colors.
- **Fonts**: `font-display` → Instrument Serif (headings, prices, large text). `font-body` → Geist (labels, body, UI). `font-mono-spaced` → `font-feature-settings: "tnum"` (phone numbers, prices in running text).
- **Glass effects**: `.glass` for general overlays; `.glass-strong` for modals; `.liquid-glass` for the nav. These are defined in `index.css` and rely on `backdrop-filter`.
- **Grain overlay**: A fixed `div.grain-overlay` in `App.js` sits on top of the entire page at `opacity: 0.22` with `mix-blend-mode: multiply` — do not add another.
- **Refractive glass**: `GlassFilter.jsx` injects an SVG with `id="container-glass"` used by `backdrop-filter: url("#container-glass")` in `.liquid-glass`. This distortion only renders in Chromium; Safari/Firefox fall back to blur.

## Component patterns

- **Bottom sheets**: All modal/sheet panels (`ItemModal`, `CartSheet`, `CheckoutForm`) slide from `y: "100%"` using Framer Motion spring `{ stiffness: 320, damping: 36 }`. Always `max-h-[92vh] rounded-t-[28px]`.
- **Scroll animations**: Use `whileInView` with `viewport={{ once: true, margin: "-15%" }}` and `ease: [0.22, 1, 0.36, 1]`.
- **data-testid**: All interactive elements must carry a `data-testid` attribute.
- **No emojis**: Strictly no emojis anywhere in UI text, labels, or descriptions.
- **Path alias**: `@/` resolves to `frontend/src/` (configured in `craco.config.js`).
- **cn helper**: `import { cn } from "@/lib/utils"` for conditional class merging (clsx + tailwind-merge).

## Known issues

- `withVisualEdits` in `craco.config.js` is commented out — this prevents a webpack `allowedHosts` error. Do not re-enable it.
- `munchy` color alias maps to `--munchy-red` in CSS but its actual value is orange (`24 94% 53%`), not red. This is intentional — do not change the variable name.
