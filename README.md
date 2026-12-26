# Rohit Raj · Software Developer

Next.js 16 App Router, React 19, strict TypeScript and Tailwind CSS. The portfolio includes a responsive hero, project previews and case studies for ResumeLens AI and SketchBoard. GSAP, ScrollTrigger and Lenis provide motion on supported devices. Keyboard and touch navigation use native scrolling, and reduced-motion mode skips animation.

## Local development

Use Node.js 24 LTS and npm. Run `npm ci`, place the approved PDF at `public/Rohit-Raj-Resume.pdf`, then run `npm run dev` and open http://localhost:3000. The file contains contact details and is publicly downloadable when served. Git ignores it.

## Checks

- `npm run lint` checks Next.js and TypeScript lint rules.
- `npm run typecheck` generates route types and checks TypeScript.
- `npm run build` creates the production build.
- `npm start` serves the production build.
- After building, run `npm test` with Google Chrome installed and the resume PDF present. Playwright starts the local production server on port 3100.

GitHub Actions runs these checks for pushes and pull requests with a synthetic PDF and reserved test origin. The workflow uses a read-only token and installs Playwright Chromium. See [quality report](docs/quality-report.md) and [performance measurements](docs/performance.md).

Clean checkout verification on 27 December 2026 used Node 24, npm 11 and Playwright Chromium on Windows. `npm ci`, lint, strict type checking and the production build passed. All five browser tests passed with a synthetic PDF. The dependency audit reported zero vulnerabilities. A separate local run verified the approved resume download byte for byte.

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
| `RESUME_URL` | Direct public HTTPS URL of the approved PDF, under 5 MiB. Required for Git deployments. Avoid redirects, query parameters and credentials. |

The build copies the approved PDF into `public` and stops if it cannot obtain a valid file. Use a public file that you intend to share. The CI fixture is only generated in the test runner.

After deployment, verify `/`, `/projects/resumelens-ai`, `/projects/sketchboard`, `/robots.txt`, `/sitemap.xml`, `/social-card` and the resume download. Check that all three canonical URLs use the production domain.
