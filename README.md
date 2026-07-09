# MedCare — Landing Page

A responsive React + Tailwind CSS landing page for a healthcare platform, built from a provided design screenshot.

## Tech Stack

- React 18 (functional components + hooks)
- Vite (build tool / dev server)
- Tailwind CSS (utility-first styling)
- lucide-react (icon set)
- framer-motion (installed, ready for extra animation if you want it)

## Folder Structure

```
medcare-landing/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        Sticky header, nav links, mobile menu
│   │   ├── Hero.jsx          Hero section with heading, CTAs, doctor image
│   │   ├── Features.jsx      "Discover Our Benefits & Features" grid
│   │   ├── TrustedBy.jsx     "Trusted by 100+ companies" logo strip
│   │   ├── Consultants.jsx   Consultant cards + online-consult banner
│   │   ├── MapFeatures.jsx   Map graphic + "Additional Medical Features"
│   │   ├── CTA.jsx           Full-width gradient call-to-action banner
│   │   └── Footer.jsx        Footer with link columns and socials
│   ├── App.jsx               Assembles all sections in order
│   ├── main.jsx               React entry point
│   └── index.css              Tailwind directives + base styles
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the dev server**

   ```bash
   npm run dev
   ```

   Open the printed local URL (usually `http://localhost:5173`).

3. **Build for production**

   ```bash
   npm run build
   ```

   Output goes to `dist/`. Preview it with:

   ```bash
   npm run preview
   ```

## Design Notes

- **Colors**: purple/indigo accent (`#6C5CE7`) for buttons and highlights, a soft pink gradient (`#FDEBF3`) behind the hero, and a near-black footer (`#0D0B1F`) — matching the reference screenshot's palette.
- **Typography**: Plus Jakarta Sans for headings, Inter for body text (loaded via Google Fonts in `index.html`).
- **Section order** follows the screenshot top to bottom: Navbar → Hero → Benefits & Features grid → Trusted-by logos → Consultants + online-consult strip → Map + additional features → CTA banner → Footer.
- **Images**: the hero photo and consultant avatars use placeholder URLs (Unsplash / randomuser.me). Swap these `src` values for your own licensed assets before shipping to production.
- **Mockup graphics** inside the feature cards (phone, chat, bars, calendar) are built with plain Tailwind divs rather than images, so they scale cleanly and need no extra assets.

## Responsive Behavior

- **Mobile (< 640px)**: single-column stacking everywhere, hamburger nav menu, hero image moves below the text.
- **Tablet (640–1024px)**: feature/consultant cards move to a 2-column grid, nav links still hidden behind the hamburger below the `md` breakpoint.
- **Desktop (≥ 1024px)**: full multi-column layouts, inline nav links, hero split 50/50 with the doctor photo.

## Accessibility & Quality

- Semantic landmarks (`header`, `main`, `section`, `footer`) and one `h1` per page.
- Visible focus outline defined in `index.css` (`:focus-visible`).
- `prefers-reduced-motion` respected — animations are disabled for users who request it.
- Buttons and icon-only controls have `aria-label`s where the icon alone wouldn't be descriptive.

## Customizing

- Update the palette in `tailwind.config.js` under `theme.extend.colors.brand`.
- Update nav links, footer columns, and copy directly in the relevant component file — all content lives in small arrays/constants at the top of each file for easy editing.
