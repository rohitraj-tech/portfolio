# Portfolio

Next.js App Router with strict TypeScript, Tailwind CSS and ESLint.
The home route displays the hero and project links.
For the resume download, place the approved PDF at `public/Rohit-Raj-Resume.pdf` before building. Git ignores this file because it contains personal contact details. The site serves it publicly when present.

## Local development

Use Node.js 24 LTS and npm. Run `npm ci` followed by `npm run dev` and open http://localhost:3000.

## Checks

- `npm run lint` checks Next.js and TypeScript lint rules.
- `npm run typecheck` generates route types and checks TypeScript.
- `npm run build` creates the production build.
- `npm start` serves the production build.
- After building, run `npm test` with Google Chrome installed and the resume PDF present. Playwright starts the local production server on port 3100.

Set `SITE_URL` to the verified public HTTPS origin before building for deployment. Without it, the sitemap is empty and canonical URLs, social URLs and the robots sitemap reference are omitted.

## Structure

- `src/app` contains routes, the root layout and global styles.
- `src/components/layout` contains shared page structure.
- `src/components/ui` contains reusable UI elements.
- `src/content` holds page copy.
- `src/config` holds site settings.
