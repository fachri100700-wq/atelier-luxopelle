# ATELIER LUXOPELLE — Tailwind CSS Website

Responsive three-page product website built with HTML, Tailwind CSS, Vanilla JavaScript and Vite.

## Requirements
- Node.js 18+
- npm

## Install and run
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Pages
- `/` — landing page
- `/animal-feed.html` — Animal Feed Ingredients catalogue
- `/industrial-machinery.html` — Industrial Machinery catalogue

## Styling
Page layout, responsive behavior, typography, colors, cards, navigation, controls, and catalogue components use Tailwind utility classes directly in HTML. `src/style.css` only contains Tailwind directives, a minimal global base layer, and text selection styling. Custom colors, fonts, and keyframe animations are configured in `tailwind.config.cjs`.

## Features
- English / Italian language toggle saved in localStorage
- Floating sticky navigation and responsive mobile menu
- Scroll reveal and hero motion with reduced-motion support
- Searchable product catalogues with expandable details
- Local product imagery

## Banner text visibility fix

The landing-page hero copy now uses a dedicated Tailwind `animate-banner-copy-enter` animation and remains visible by default. It no longer shares the scroll-reveal opacity classes, avoiding the `motion-safe:opacity-0` override that could keep the banner text invisible.


### Typography and language-toggle parity

The banner heading uses Playfair Display with the italic second line, matching the CSS version. The EN/IT switch uses the compact 74×32 px two-segment treatment, DM Sans 9 px / 700 typography, and a sliding active indicator. The thumb remains in the DOM while switching so the transform transition animates smoothly.
