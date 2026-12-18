# Project memory

## Product intent & audience

- Redesign of "Jay Petroleum" static Google Site (petroleum/auto products store in Vasad, near Vasad Chowkdi) into a static showcase site (Vite + React, no backend).
- E-commerce/cart/pricing removed entirely; pure product catalogue — customers contact by phone/WhatsApp to buy.
- Audience: local retail customers buying batteries, engine oils, lubricants.

## Brand personality & voice

- Trustworthy, local, premium-feel showcase; big bold statement typography over promotional pricing/discounts.

## Visual design & UX direction

- Vertex-style aesthetics: pure black background, frosted-glass cards, huge bold fading-white headings, pill buttons, fade-up scroll-reveal animations.
- Hero: full-screen photo backdrop in frosted glass panel with Browse Products / Chat on WhatsApp buttons.
- Trust strip: Genuine Brands, Prompt Service, Expert Advice, Competitive Prices.
- **Home page now brand-led**: three large photo brand cards (Livfast – Car Batteries, Castrol – Engine Oils, Servo – Lubricants & Greases) replacing the old separate Brands section; old Brands section removed from navigation.
- Clicking a brand opens a dedicated brand page: own banner photo, description, product grid (6 per brand, 18 total), category filters, search bar, and an "All Brands" back button.
- Product cards show photo, brand, description only — no prices, no Add buttons.
- Remaining sections: About with statement typography, Why Choose Us cards, Contact (phone, email, address, hours, embedded Google Map of Vasad Chowkdi).
- Persistent WhatsApp floating bubble + back-to-top button; fully mobile-responsive with hamburger menu, smooth scrolling, hover animations.
- CSS includes new brand-card and brand-hero styles.

## Decisions, constraints & rationale

- Static-only, no prices/cart, Vertex-style aesthetics — firm user decisions.
- Brand-centric navigation is the current structure; treat as firm unless user revisits.
- **Images: user asked to "take from Google" — not done due to copyright; license-free stock photos used across hero, brand cards, and all products instead.** User was told to send real shop/stock photos for authenticity.
- Lucide icons only; Tailwind styling; `@/` path alias; no extra UI packages (per global instructions).
- Data-driven in-code arrays for brands/products for easy editing; placeholders pending owner data.
- Working hours: Mon–Sat 9–7, Sunday closed. Contact destination stored in code; keep contact references but never store credential/secret values in memory.

## Open questions & assumptions

- Real product catalog, real photos, and logo/branding assets from owner (currently license-free stock placeholders) — user was invited to supply shop photos.
- Any brand copy revisions needed for the premium tone (old About copy may read as promotional).
- Pricing remains removed at user's request; confirm if ever reinstated.