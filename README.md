# Portfolio — Aaryan Yadav

A single-page portfolio where the page is an embedding space: ~5,000 glowing
points on a fixed WebGL stage re-form into a new shape for every chapter, and
an "Ask my résumé" terminal answers questions with cited retrieval, all in the
browser.

## Stack

- **Framework**: React 19, Vite 8
- **3D**: Three.js + `@react-three/fiber` (lazy-loaded after first paint)
- **Motion**: GSAP (ScrollTrigger, SplitText) + Lenis, all switched off for
  `prefers-reduced-motion`
- **Styling**: plain CSS with design tokens (`src/styles/tokens.css`)
- **Lint**: ESLint 9 (flat config) with React Hooks rules

## Getting started

```bash
# Prereqs: Node >= 20.19 (CI uses the version in .nvmrc: 22)
npm install
cp .env.example .env.local   # edit values as needed
npm run dev
```

## Scripts

| Command           | What it does                                    |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Start Vite dev server with HMR                  |
| `npm run build`   | Produce a production build in `dist/`           |
| `npm run preview` | Preview the production build locally            |
| `npm run lint`    | Run ESLint across the source tree               |
| `npm run lint:fix`| Apply ESLint autofixes                          |
| `npm run ci`      | Lint + build (used by `.github/workflows/ci.yml`) |

## Environment

All client-exposed variables must be prefixed `VITE_`. See `.env.example`.

| Variable         | Purpose                                     |
| ---------------- | ------------------------------------------- |
| `VITE_SITE_URL`  | Canonical URL used for SEO tags             |
| `VITE_BASE_PATH` | Optional sub-path for non-root deployments  |

## Deployment

The `dist/` directory is a plain static bundle — host it anywhere.

- **Netlify / Cloudflare Pages** — `public/_headers` and `public/_redirects` are
  copied into the build and provide SPA fallback + security headers.
- **Vercel** — `vercel.json` at the repo root provides the same.
- **Docker** — `Dockerfile` builds a minimal nginx image serving on :8080
  with the configured CSP / HSTS / permission-policy headers.

## Security posture

- Content-Security-Policy, `X-Frame-Options: DENY`, `X-Content-Type-Options:
  nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a
  tight `Permissions-Policy` are applied via host configs.
- Every external `target="_blank"` link uses `rel="noopener noreferrer"`.
- The Ask terminal runs entirely client-side: nothing typed into it leaves
  the browser.
- Production bundles strip `console.log`/`console.info`/`console.debug`.
- An app-wide `<ErrorBoundary>` catches render-time failures so the rest
  of the page stays usable.

## Project structure

```
src/
├── components/
│   ├── Stage/          # ParticleStage (R3F), shapes, physics, shaders, lazy loader
│   ├── AskAaryan/      # Ask terminal UI, résumé KB, keyword retrieval
│   ├── Nav, Hero, Experience, Work, WinsStrip, Contact, Footer
│   └── Preloader, Cursor, ErrorBoundary
├── content/site.js     # every piece of copy and every link
├── motion/motion.js    # Lenis, ScrollTrigger reveals, hero reveal, count-ups
├── store/stage.js      # shared state between the DOM and the WebGL stage
├── styles/tokens.css   # colour/type tokens, dark + light
├── App.jsx             # page shell
└── index.css           # all styles
```

## License

MIT. Content (copy, imagery) © Aaryan Yadav — please don't republish
without permission.
