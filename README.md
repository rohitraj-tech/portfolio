# Rohit Raj · Software Developer

Next.js 16 App Router, React 19, strict TypeScript and Tailwind CSS. The portfolio includes a responsive hero, four featured flashcards for ResumeLens AI, SketchBoard, RaagOne and the E-commerce QA Suite, plus an expandable list of 21 other projects. All 25 have case studies. GSAP, ScrollTrigger and Lenis provide motion on supported devices. Keyboard and touch navigation use native scrolling, and reduced-motion mode skips animation.

## Local development

Use Node.js 24 LTS and npm. Run `npm ci`, then `npm run dev` and open http://localhost:3000. Keep personal documents outside `public`. The home page shows “Resume Coming Soon”.

## Checks

- `npm run lint` checks Next.js and TypeScript lint rules.
- `npm run typecheck` generates route types and checks TypeScript.
- `npm run build` creates the production build.
- `npm start` serves the production build.
- After building, run `npm test` with Google Chrome installed. Playwright starts the local production server on port 3100.

GitHub Actions runs these checks for pushes and pull requests with a reserved test origin. The workflow uses a read-only token and installs Playwright Chromium. See [quality report](docs/quality-report.md) and [performance measurements](docs/performance.md).

The browser suite checks section links, project navigation, gallery zoom and keyboard focus, email copying and its permission fallback, responsive layouts, metadata, security headers and the private resume URL (HTTP 404). See the [feature review](docs/feature-audit.md) for the design decisions and evidence sources.

## Structure

- `src/app` contains the home page, static case studies, social card, crawler files, layout and styles.
- `src/components/layout` contains shared page structure.
- `src/components/ui` contains reusable UI elements.
- `src/components/motion` loads and cleans up animation effects.
- `src/content` holds typed project data, screenshots and copy.
- `src/config` holds site, motion and SEO settings.
- `tests` contains the production browser suite.

## Vercel

Import the repository as a Next.js project. Select the branch containing this app as the production branch. Use Node.js 24 and the commands in `vercel.json`. Configure these values in Vercel before building, using `.env.example` as a reference.

| Variable | Value |
| --- | --- |
| `SITE_URL` | Verified public HTTPS origin without a path. Required for canonical URLs, social URLs and sitemap entries. |

After deployment, verify `/`, `/projects/resumelens-ai`, `/projects/sketchboard`, `/robots.txt`, `/sitemap.xml` and `/social-card`. Check that all canonical URLs use the production domain and that `/Rohit-Raj-Resume.pdf` returns 404.
