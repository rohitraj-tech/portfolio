# Portfolio

Next.js App Router with strict TypeScript, Tailwind CSS and ESLint.
The home route currently displays a placeholder title.

## Local development

Use Node.js 24 LTS and npm. Run `npm ci` followed by `npm run dev` and open http://localhost:3000.

## Checks

- `npm run lint` checks Next.js and TypeScript lint rules.
- `npm run typecheck` generates route types and checks TypeScript.
- `npm run build` creates the production build.
- `npm start` serves the production build.

## Structure

- `src/app` contains routes, the root layout and global styles.
- `src/components/layout` contains shared page structure.
- `src/components/ui` contains reusable UI elements.
- `src/content` holds page copy.
- `src/config` holds site settings.
