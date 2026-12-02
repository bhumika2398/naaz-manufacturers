# Naaz Manufacturers — website

Website for Naaz Manufacturers, Bengaluru: labels, barcode consumables, barcode printers and custom
packaging. Quote-only (no prices).

**Stack:** Next.js 16 (App Router, Turbopack, Cache Components) · React 19 · TypeScript strict ·
Tailwind CSS v4 (`@theme` tokens) · Motion · GSAP ScrollTrigger · React Three Fiber + drei · Radix ·
React Hook Form + Zod · Resend (mock mode by default).

## Run

```bash
npm install
cp .env.example .env.local    # optional
npm run dev                   # http://localhost:3000   (PowerShell: npm.cmd run dev)
```

| Script | Purpose |
| --- | --- |
| `npm run dev` / `build` / `start` | Develop / production build / serve |
| `npm run lint` · `npm run typecheck` · `npm run format` | ESLint · tsc · Prettier |

## Environment

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (sitemap, robots, JSON-LD) |
| `RESEND_API_KEY` | Sends quote emails. Empty = mock mode (logged to the server console) |
| `QUOTE_TO_EMAIL` / `QUOTE_FROM_EMAIL` | Recipient / verified sender |

## Fill in before launch

`src/lib/constants.ts` holds every business fact. Phone, WhatsApp, email, street address and hours
are **empty TODOs** — the UI hides those links (Call Us falls back to the contact page) until filled.
Product specs marked `example: true` in `src/data/products.ts` show an asterisk.

## Design — cinematic black / white / orange

Tokens in `src/styles/tokens.css` (Tailwind default palette reset): black `#0A0A0A`, near-black `#121212`,
line-on-dark `#26262A`, white, off-white `#F6F6F4`, line-on-light `#E7E7E2`, orange `#FF5B1F` (hover `#E84A10`;
`#C2410C` for small orange text on light, for AA), muted `#6B6B66` / `#A3A3A0`. Geist + Geist Mono.
Dark headlines: weight 400, huge, tight. Light headlines: weight 600. Mono orange eyebrows with a 1px rule.

## Intro

`components/layout/Intro.tsx`: ~2.2s black intro (counter, NAAZ mask reveal, orange wipe), once per session
(`sessionStorage`), skippable by click or Esc, skipped for reduced motion. The real page renders underneath.

## 3D and motion

Two 3D moments, both still at rest:

1. **Hero** (`three/HeroGears.tsx`): dark brushed-metal gears under orange rim lights. One 1.2s intro (gears spin in), then they turn with your scroll position and tilt toward the cursor while hovered; they stop when you stop.
2. **Packaging** (`sections/PackagingSteps.tsx`): on desktop the section pins and scrolling folds a printed sheet into a box (print → foil → die-cut → fold) with a progress bar.

Both render on demand (no frames when nothing changes). Below 1024px, with reduced motion or without WebGL the same content shows as static illustrations (`ui/ProductArt.tsx`, `ui/MetalArt.tsx`). Image cards on the Packaging, About and product pages tilt toward the cursor on hover (`ui/TiltImage.tsx`).

## Landing screen

`layout/Intro.tsx` plays once per browser session (add `?intro` to the URL to replay it): counter, NAAZ reveal, orange curtain. Enter/Esc/click skips it.

## Quote basket

There is no payment — products are quote-only. Customers add items (with quantity and notes) from product cards, product pages and the Packaging page box styles. The basket (`lib/basket.ts`, localStorage) opens from the navbar and carries into the quote form on `/contact`.

## Deploy (Vercel)

Push to GitHub → Vercel **Add New → Project** → import → add env vars → Deploy.
