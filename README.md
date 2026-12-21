# LED WALL — Architectural Lighting Storefront

A responsive, high-craft architectural lighting showcase and quote-request web experience inspired by [ledwell.in](https://ledwell.in/). Built with **React 19**, **TypeScript**, **Vite 7**, and custom motion CSS under the **Nocturne Gallery** design language.

> **Note:** The storefront experience we built runs **100% frontend-only** (client-side React state + locally bundled assets). Unused backend starter scaffolding (`express`, `tRPC`, `drizzle-orm`, `mysql2`) remains untouched in `server/` and `shared/` if you later wish to connect a real database, quote API, or CMS.

---

## ✨ Key Features

- **Infinite Free-Flow Hero Carousel** — Four flagship lighting slides (`SPOT ON`, `IBRO`, `SCAPELIGHT`, `ORCHID`) with seamless pointer drag-to-slide (left↔right wrapping with zero numbered order indicators), edge navigation arrows, pause-on-hover, and subtle parallax.
- **Magnetic Track Brand Intro** — Full-width dark track-lighting band presenting the LEDwell architectural lighting philosophy.
- **2-Row Expanding Flex Accordion Explorer** — All 10 lighting categories (`COB LIGHT`, `GENERAL LIGHTS`, `HANGING LIGHTS`, `OUTDOOR LIGHTS`, `PREMIUM MIRROR LIGHTS`, `PROFILES`, `STRIP LIGHTS & ACCESSORIES`, `SURFACE LIGHTS`, `TRACK LIGHTS`, `NXT SERIES`) using official dark-grey collapsed icons and expanding smoothly on hover/tap to reveal all **31 official sub-category product cutouts**.
- **Smart LED Lighting Banner** — Light architectural band showcasing miniature precision lighting.
- **Interactive Dusk Home Visualizer** — Full-width dusk residential elevation (`brand-exterior.webp`) with **5 pulsing `+` hotspot markers** (`LW-SL-622`, `LW-WL-456`, `LW-BL-410`, `LW-WW-475`, `LW-SL-618`). Desktop shows translucent frosted-glass hover cards; mobile/tablet displays a dedicated unclipped preview strip below the image. Supports `Escape` and outside-click dismissal.
- **Animated NXT Gradient Band** — Full-width multi-stop animated gradient banner highlighting the NXT Premium Architectural Lights series.
- **Featured Products & Crossfade Detail Slider** — 5-card architectural lighting gallery with sharp hover hairline outline, amber top-edge accent, slide-up **Add to quote** action bar, and dark bottom-left spinner toast.
- **Rich Product Details Modal** — Click any product (accordion, hotspot, search result, slider, or card) to inspect technical specifications (`Power`, `IP Rating`, `Beam`, `Warranty`), choose **Color Temperature** (`2700K Warm`, `3000K Neutral`, `4000K Cool`) and **Finish** (`Matte Black`, `Architectural White`, `Anodised Grey`), adjust quantity, and add to quote or proceed directly. Includes body scroll lock, `Escape` dismissal, and keyboard focus restoration.
- **3-Step Quote / Enquiry Workflow** — Complete in-page drawer (`1. Cart → 2. Project & Delivery Details → 3. Confirmed`) with quantity steppers, variant tracking, validated form submission, generated reference number (`LW-2026-XXXX`), and clean `@media print` summary sheet support.
- **Live Product Search Overlay** — Instant filtering across all product codes, categories, and sub-categories with product thumbnails.
- **Full Responsive & Accessible Support** — Fluid layouts tested across mobile (`390×844`), tablet (`768×1024`), and desktop (`1440×900+`), zero horizontal overflow, keyboard navigation, and `prefers-reduced-motion` compliance.
- **Custom Branding** — Custom `LW` monogram SVG favicon and `LED WALL` browser tab title.

---

## 🛠 Tech Stack

| Layer | Technologies |
| --- | --- |
| **UI & Logic** | React 19, TypeScript, JSX, Wouter |
| **Styling & Motion** | Custom CSS (`client/src/index.css`), Tailwind CSS v4, Raleway (Google Fonts), Lucide React icons |
| **Browser APIs** | `IntersectionObserver`, `requestAnimationFrame`, Pointer Events (`setPointerCapture`), CSS `backdrop-filter`, `translate3d`, `@media print` |
| **Build & Tooling** | Vite 7, pnpm, TypeScript (`tsc --noEmit`) |
| **Backend Scaffold *(unused)*** | Express, tRPC, Drizzle ORM, MySQL2 (included in starter template; ready for future API integration) |

---

## 📁 Project Structure

```text
├── client/
│   ├── index.html                  # App entry, LW favicon, LED WALL title
│   ├── public/
│   │   ├── favicon.svg             # Custom dark/amber LW browser tab icon
│   │   └── assets/
│   │       ├── *.webp / *.png      # Hero banners, dusk elevation, category icons, featured SKUs
│   │       └── official/           # 33 official LEDwell track & sub-category images
│   └── src/
│       ├── App.tsx                 # Client routing (/, /404)
│       ├── main.tsx                # React root bootstrap
│       ├── index.css               # Design tokens, animations, responsive & print styles
│       └── pages/
│           └── Home.tsx            # Complete storefront UI, state & 3-step quote flow
├── server/                         # Unused starter backend scaffolding
├── shared/                         # Shared starter types & constants
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ (tested on Node 24)
- **pnpm** 10+

### Install & Run Locally

```bash
# Install dependencies
pnpm install

# Start Vite development server
pnpm exec vite --host 127.0.0.1 --port 5173
```

### Type Check & Production Build

```bash
# Run TypeScript check
pnpm check

# Build static production bundle (outputs to dist/public/)
pnpm build:static
```

---

## 📄 Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev:static` | Start Vite static dev server |
| `pnpm build:static` | Build frontend production bundle to `dist/public/` |
| `pnpm check` | Type-check all TypeScript files (`tsc --noEmit`) |
| `pnpm test` | Run starter Vitest tests |
| `pnpm build` | Full starter build (Vite + Express esbuild bundle) |

---

## 🔮 Future Backend Integration

To turn this quote-only frontend into a full-stack commerce or enquiry platform:
1. Wire the Step 2 form submission in `Home.tsx` (`submitQuoteOrder`) to a backend route in `server/routers.ts` to persist quotes and notify your sales desk via email/CRM.
2. Move product/category catalogs out of `Home.tsx` into MySQL (via Drizzle ORM) or a headless CMS.
3. Add server-side pricing, inventory, and payment gateway integration if enabling direct checkout.

---

## 📜 License

MIT License. Visual assets belong to LEDwell and are referenced for this frontend showcase project.
