# Portfolio — Aaryan Yadav

Immersive creative-frontend portfolio built with React 19, Vite, Three.js,
GSAP, and Framer Motion. Ships as a static single-page app with
production-grade security headers, route-based code splitting, and an
error boundary so runtime failures never white-screen the site.

## Stack

- **Framework**: React 19 + React Router 7
- **Build**: Vite 8 (manual vendor chunking, esbuild minify)
- **Styling**: Tailwind CSS 4 via `@tailwindcss/vite`
- **Motion**: Framer Motion + GSAP (with `prefers-reduced-motion` support)
- **3D**: `@react-three/fiber` + `@react-three/drei`
- **Lint**: ESLint 9 (flat config) with React Hooks rules

## Getting started

```bash
# Prereqs: Node >= 20.11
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
- Contact form validates email format, caps field lengths, and has a
  honeypot to silently discard bot submissions.
- Production bundles strip `console.log`/`console.info`/`console.debug`.
- An app-wide `<ErrorBoundary>` catches render-time failures so the rest
  of the page stays usable.

## Project structure

```
src/
├── animations/     # GSAP and Framer Motion animation primitives
├── components/     # Reusable UI (ErrorBoundary, NavBar, modals, 3D scene)
├── hooks/          # useGsapReveal, useTiltEffect, useMousePosition, ...
├── pages/          # Route-level components (code-split via React.lazy)
├── routes/         # Router definitions + Suspense fallback
├── sections/       # Large page compositions (Hero, Projects, Contact, ...)
├── utils/          # constants, class-name helper
├── App.jsx         # Layout shell (nav, cursor, scroll progress)
├── main.jsx        # Root + ErrorBoundary + BrowserRouter
└── index.css       # Tailwind layer + custom CSS components
```

## License

MIT. Content (copy, imagery) © Aaryan Yadav — please don't republish
without permission.
