# Nocta — Go where it's dark

Nocta is a single-page showcase for fictional week-long dark-sky field residencies set inside five certified dark-sky reserves. Designed like an engraved star atlas printed in warm near-black ink and a single pine-green plate on bone paper, it pairs custom WebGL2 fragment shaders with scroll-driven typography, film frames, star charts, and live observatory clocks.

## Tech Stack

- **React** (`react` 19, `react-dom` 19)
- **TypeScript** (`typescript` 7)
- **Vite** (`vite` 8, `@vitejs/plugin-react` 6)
- **Lenis** (`lenis` 1.3.30) for smooth scrolling
- **WebGL2** custom GLSL fragment shaders (black hole engraving & solar eclipse)
- **Bundled Variable Fonts**: `@fontsource-variable/archivo` and `@fontsource-variable/inter`

## Main Features

- **Preloader & Hero Dive** — A percentage loader over a ray-traced engraved black hole that expands into the hero and responds to pointer lensing; scrolling dives into the accretion disk until the pine plate fills the screen.
- **Premise & 3D Film Tunnel** — Scroll-lit statement with an inline photo chip and odometer (`640 km`), followed by a pinned tunnel of film frames flying past the viewer.
- **Five Reserves** — Vertical numbered reserve index with keyboard navigation, mirrored photography and seeded SVG star charts pressed like records, plus a ruled odometer specification table (Atacama, NamibRand, Aoraki Mackenzie, La Palma, Jasper).
- **Field Kit** — A hairline-ruled five-item equipment specification sheet.
- **Hour by Hour (The Week)** — Sticky photo frame with pine crop-mark ticks, timestamped steps, and circular center-reveal transitions synced to scroll.
- **Field Notebook** — Circular plate flood revealing a curved 12-card constellation wheel driven by scroll, pointer drag, or arrow keys.
- **New-Moon Departures** — Full-width schedule table with computed SVG moon phases, illumination percentages, seat availability, `mailto:` reservation drafts, and a lagging cursor preview card.
- **Solar Eclipse Closing & Footer** — Scroll-controlled engraved solar eclipse shader reaching totality with corona rays and diamond ring, a dictionary entry for *noctilucent*, and live timezone clocks for four reserves.

## Getting Started

```bash
npm install
npm run dev
```

Build and preview for production:

```bash
npm run build
npm run preview
```

Type-check only:

```bash
npm run typecheck
```

## Project Structure

```text
index.html
vite.config.ts
tsconfig.json
public/
  favicon.svg
  img/                  # 21 monochrome-styled WebP field photographs
src/
  main.tsx              # Font imports, stylesheets, and React root
  App.tsx               # Section order and loader readiness state
  content.ts            # All copy, reserve data, kit items, departures, and clocks
  vite-env.d.ts         # Ambient Vite & CSS type declarations
  components/           # BlackHole, Eclipse, Hero, Why, Skies, Kit, Week, Notes, Departures, Closing, Nav, Loader, Ph, Odometer, MoonIcon, StarDisk
  lib/                  # WebGL2 quad helper, adaptive scaling, RAF ticker, Lenis, moon math, PRNG, hooks
  styles/               # base.css and one stylesheet per section
```

## Credits

Photography assets in `public/img/` are fictional concept images generated for this project. All names, quotes, pricing, and departure dates are fictional; the five dark-sky reserves referenced (Atacama, NamibRand, Aoraki Mackenzie, La Palma, and Jasper) are real locations.

Designed and built by Alyan Hassan
