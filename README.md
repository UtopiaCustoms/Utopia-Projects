# Utopia Customs Website

Production website for **Utopia Customs**, a Johannesburg custom apparel and design studio.

## Stack

- Next.js App Router
- React and strict TypeScript
- Tailwind CSS
- Motion for React
- ESLint and Prettier

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
```

## Project structure

- `src/app` — routes, metadata, sitemap, robots, and global styles
- `src/components` — reusable UI, form, and motion primitives
- `src/config` — verified business and navigation configuration
- `src/design-system` — shared tokens, typography, and motion presets
- `public` — approved web-ready brand and homepage assets
- `legacy` — preserved static prototype for historical reference
- `docs` — design-system documentation

## Content policy

Only verified public business details and approved web-ready assets belong in this repository. Do not commit credentials, private client source files, local environment files, build output, or dependency folders.
