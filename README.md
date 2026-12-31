# Ankit Jangid’s portfolio

Next.js App Router site with React Three Fiber previews and Notion project articles.

## Local development

Use Node.js 22.12 or newer. Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000).

The homepage works without credentials. To load articles, put these variables in an untracked `.env.local` file and restart the server.

| Variable | Purpose |
| --- | --- |
| `NOTION_TOKEN` | Server-only token for an integration with read access to the projects database |
| `NOTION_PROJECTS_DB_ID` | Database with Name, Order and Executed properties |
| `NEXT_PUBLIC_WEBSITE_URL` | Public site origin including the protocol, set before building |

Keep the projects database limited to public material. The reader looks up every named page by slug. The [portfolio list](lib/portfolio.ts) controls the homepage, sitemap and sharing cards. See [search and sharing](docs/phase-3/README.md) for URL fallbacks.

## Verification

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Stop the dev server before building in the same checkout because both use `.next`. Run `npm start` to serve the build.

The [workflow](.github/workflows/nextjs.yml) runs these checks and tests metadata against local fixtures. It does not publish a site. The browser checks for [3D previews](docs/phase-1-5/README.md), [articles](docs/phase-2-4/README.md) and [keyboard and motion preferences](docs/phase-2-5/README.md) can be run separately with Chrome and playwright-core.

## Hosting

Use a Next.js host or Node.js server. The dynamic project route reads Notion at request time and cannot be served by a static GitHub Pages export. Supply the public URL at build time and both Notion variables at runtime. Deploy the generated `public/portraits` and `public/draco` files with the rest of `public`. The Next configuration creates them during development and production builds.

The package manifest overrides Next.js 15’s nested PostCSS version to use the same patched release as Tailwind. Recheck the override with `npm ls postcss` and `npm audit` when upgrading Next.js.
