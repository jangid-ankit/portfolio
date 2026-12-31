# Phase 3 · Search and sharing

Set `NEXT_PUBLIC_WEBSITE_URL` to the public site origin before building, including the protocol. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` supplies the fallback. Local development defaults to http://localhost:3000. Without either variable a production build omits absolute canonical and sharing URLs and produces an empty sitemap. Rebuild after changing the domain.

The [portfolio list](../../lib/portfolio.ts) supplies the four homepage links, sitemap entries, descriptions and preview assets. The homepage and four project cards are generated at build time under `/share/<slug>`. They use the portrait and existing PNG model previews. They require no live Notion connection or client-side WebGL.

The project page and metadata share a request-scoped Notion lookup. Other valid Notion projects use a generic description and the homepage image. Missing or unavailable pages request no indexing.

## Local production check

Build with a reserved test domain, then run the local server with sample project titles. Use a separate checkout if another Next.js process is using the build directory.

```sh
export NEXT_PUBLIC_WEBSITE_URL=https://portfolio.example
npm run build
NOTION_TOKEN=test NOTION_PROJECTS_DB_ID=test node --require ./docs/phase-3/fixture.cjs node_modules/.bin/next start -H 127.0.0.1 -p 3459
```

From another terminal run `node docs/phase-3/check-seo.mjs http://127.0.0.1:3459`. The check inspects the HTML sent to a social crawler, unique titles and descriptions, canonical URLs, Open Graph and Twitter image URLs, all five PNG dimensions, robots.txt, sitemap.xml and the missing project response. It makes no requests to social platforms.
