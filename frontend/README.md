# Quanta Scientific Club — website (v3)

React 18 + Vite 5 + React Router 6. Plain CSS (`src/styles.css`), self-hosted fonts, no CMS:
all content lives in `src/data/*.js` and is edited in code.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
npm run preview  # serve dist/ on http://localhost:4173
```

Deploy `dist/` on any static host. `vercel.json` already rewrites every path to `index.html`.

## Pages

| Route | Content |
|---|---|
| `/` | Orbit hero (every activity is a dot on the three orbits of the logo), club numbers, seasons timeline, signature series, latest activities, Quanta Lab, Qscience, executive board, partners |
| `/activities` | All activities with search and filters by series, type and season (`?series=quanta-talks`, `?type=talks`, `?season=2025-2026`) |
| `/activities/:id` | One activity: photo or empty frame, date, place, summary, highlights, photos |
| `/lab`, `/lab/:slug` | The five projects (SANAD, NABTA, FC Map, QUANTERS, Quanta Arcade): goal, numbers, features, screens, team, stack; Quanta Arcade also has a Windows download box |
| `/qscience` | Issue 01: editorial, spreads, contents, interviews, editorial team |
| `/team`, `/team/:id` | Executive board, departments, science teams; one profile page per member |
| `/join` | Application status (Firestore), steps, departments, commitments, rules |

Old addresses (`/events/:id`, `/projects/:slug`, `/magazine`) redirect to the new ones.

## Editing content

- **Activity**: add an object to `src/data/activities.js` (id, date, season, type, title/place/summary in en/fr/ar, `image` or `''` for an empty frame, optional `gallery`, optional `series`). Photos go in `public/activities/<id>/`.
- **Series**: `SERIES` in `src/data/club.js`. An activity joins a series through its `series` field.
- **Team member**: `EXECUTIVE_BOARD` in `src/data/club.js`. Put the photo in `public/images/board/<id>.webp`. Fill `bio: { en, fr, ar }` and `links: [{ label, url }]` to complete the profile page `/team/<id>`. Use `group` to add other groups later.
- **Partner logo**: drop the file in `public/partners/` and set `logo: '/partners/<file>'` on the partner in `PARTNERS` (`src/data/club.js`). Without a logo, a clean wordmark is shown.
- **Project**: `src/data/projects.js` (goal, quote, numbers, features, team, stack, gallery with `kind: 'wide' | 'phone'`).
- **Magazine**: `src/data/magazine.js`.
- **SEO & AI Indexing (`robots.txt`, `sitemap.xml`, `/llms.txt`, `/llms-full.txt`, PDFs)**: `npm run build` automatically runs `scripts/generate-seo-ai.mjs` to emit `robots.txt`, bilingual/trilingual `sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/ai-knowledge.json`, and 150 pre-rendered route shells with Schema.org `@graph` JSON-LD and Open Graph tags. When publishing future Qscience issues (`MAGAZINE_PUBLISHED = true` + PDF in `public/downloads/`), run `npm run extract:pdf` before `npm run build` so full PDF text and Google Scholar / `DigitalDocument` metadata are indexed automatically for search engines and AI assistants.
- **Text of the interface** (three languages): `src/i18n.jsx`.

## Languages

English, French and Arabic (RTL). One button in the header and footer switches language; the choice is
kept in `localStorage` and can be forced with `?lang=ar`.

## Motion

The orbit hero, counters, word reveals, the seasons track and the marquee all stop or become static
under `prefers-reduced-motion: reduce`. The hero canvas pauses when off screen or when the tab is hidden.

## Quanta Arcade: Windows download and browser version

The game files are too heavy to live inside this repository, so add them before deploying:

1. **Windows download.** Copy `quanta-arcade/release/QuantaArcade-1.5.0-portable.exe` (87.4 MB) to
   `public/downloads/`. The button points to `/downloads/QuantaArcade-1.5.0-portable.exe`.
   For heavy traffic, upload the file to a GitHub Release instead and change `download.url` in
   `src/data/projects.js` (entry `quanta-arcade`).
2. **Play in the browser.** The arcade web build uses absolute paths (`/assets/...`), which would clash with
   this site. Rebuild it for a sub-folder, then copy it:
   `cd quanta-arcade && npx vite build --base=/arcade/` → copy the content of `quanta-arcade/dist/` to
   `public/arcade/`. Check in the arcade code that the MediaPipe model and WASM paths also follow the base
   (`import.meta.env.BASE_URL`). The camera only works over HTTPS (or on localhost).
   To host it elsewhere (for example its own Firebase site), set `playUrl` to that address.
   Set `playUrl: ''` to hide the button.

`vercel.json` already keeps `/arcade/` and `/downloads/` out of the single-page rewrite and serves `.exe`
files as downloads.
