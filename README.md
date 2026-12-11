# Calanande Specialty Coffee

Web application for **Calanande Specialty Coffee** (_Urban Sanctuary_), built on Next.js 16, Payload CMS 3, and Cloudflare Workers (`vinext`, D1 SQLite, R2 storage) with strict TypeScript and a 3-layer RBAC engine.

## Features

- **Storefront Routes (`/id/*`, `/en/*`)**:
  - `/` — Hero promo & editorial carousel, 5-value proposition strip, featured products + 3-angle Robusta showcase, 2×2 category cards, and 4×2 social feed.
  - `/shop` — Filterable & searchable catalog (`Kopi 200g`, `Tumbler & Mug`, `Filter V60`, `Toples 680ml`) with price sorting.
  - `/product/[slug]` — Multi-angle gallery, roast/variant selector, quantity stepper, cart integration, and direct WhatsApp ordering.
  - `/story` — Brand story & 3 core values (Halal Indonesia `ID004100074114`).
  - `/guide` — Interactive home brewing guide (`Tubruk`, `Pour Over V60`, `French Press`) with servings calculator.
  - `/contact` — Studio info, channels, and WhatsApp message forwarding.
  - `/cart` & `/login` — Persistent cart, promo codes (`SEDUHSERU`, `CALANANDE10`), customer profile, and order history.
- **Payload CMS 3 (`/admin`)**:
  - Collections: `Products`, `Pages`, `Media` (R2), `Users`, `Roles`, `AuditLogs`.
  - Globals: `SiteSettings`, `Header`, `Footer`.
  - Seeding: `POST /api/seed` or `npm run seed:direct` (seeds RBAC roles, admin accounts, all 6 Calanande products, homepage, and globals).

## Getting Started

### Prerequisites

- Node.js `>=22.23.5` (Node `>=26.14.0` recommended for `cf/config` and `vinext-cloudflare deploy`)
- npm 10+

### Setup & Commands

```bash
npm install
cp .env.example .env.local

# D1 migrations & seed
npx payload migrate
npm run seed:direct

# Development
npm run dev           # Next.js 16 + Turbopack (http://localhost:3000)
npm run dev:vinext    # Vite + Cloudflare Workers dev (http://localhost:3001)

# Quality & Build
npm run lint
npm run type-check
npm run test:run
npm run build
```
