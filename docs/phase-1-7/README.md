# Phase 1.7 · Notion project pages

## Fetching and freshness

The [project route](../../app/work/%5Bslug%5D/page.jsx) previously queried Notion to collect slugs during the build, then queried the database and page blocks on every visit. The route still renders on demand. It now reads credentials only on the server and no longer needs a Notion response to build.

The [project reader](../../lib/projects.mjs) builds a slug index on first use. It follows pagination for both the database and article blocks. It keeps the first match in database order for duplicate slugs. An unknown slug returns the project not-found page without requesting blocks.

- Each warm server instance shares one index for five minutes. New, edited and removed projects can take that long to appear. A restart, a new instance or an expired index requires another read. The next request waits for fresh data.
- Each project loads its blocks on demand. Concurrent requests share pending reads. Refreshing the index drops all associated block caches. Failures are retried on the next visit.
- [Notion-hosted files](https://developers.notion.com/reference/file-object) carry temporary URLs. The reader stops reusing a block list one minute before its earliest file expiry. A file with no usable expiry prevents reuse. This protects new page requests. A previously opened tab can still contain an expired link.
- Missing configuration and request failures show a temporary unavailability message with a way back to the homepage. Each SDK call has a ten-second timeout.

## Measurements

Compared with commit `3e34874` in local production mode. Live credentials were unavailable. A local fixture supplied database and block responses through the Notion SDK, with 60 ms of simulated latency per call. Each response fit on one page. Six sequential visits on a single server instance requested articles A, A, B, A, B, B.

| Request count | Before | After |
| --- | ---: | ---: |
| Build-time database queries | 1 | 0 |
| Database queries during visits | 6 | 1 |
| Block requests during visits | 6 | 2 |
| Total during visits | 12 | 3 |

The first visit still needs both reads. The first visit to B reuses the index. The four repeat visits used no additional Notion requests. Live API latency remains unmeasured.

## Article JavaScript

[Mermaid](../../components/MermaidComponent.jsx) loads only for a diagram block. In a fresh Chrome context, the sample text article transferred 126,299 bytes of scripts, down from 270,156. Next.js reported 119 kB of first-load JavaScript for the route, down from 263 kB. The homepage remained at 110 kB.

A separate article with a flowchart and a sequence diagram transferred 338,593 bytes of scripts. Both diagrams rendered, including code split across rich-text fragments. Invalid diagrams kept their source text visible. The renderer uses Mermaid's default security settings, so custom HTML or click handlers that relied on the previous loose mode may behave differently.

## Verification

Run `node --test tests/projects.test.mjs` for pagination, slug selection, shared requests, expiry, removal and retry checks. A production browser test also covered navigation from Work, the missing-credentials state, an unknown slug, recovery after a simulated 503 and returning to all four live canvases. No browser errors occurred.
