# Article caching and media

The project list is a serializable Next Data Cache entry keyed by database, revalidated every 300 seconds. Each process shares work in flight and retains blocks in memory until the earlier of the index refresh and one minute before a signed file expires. The database must contain only public articles.

`/work/[slug]` generates HTML on demand. There is no Notion build step. The page and metadata share a lookup for the heading, date and slug. The body reads blocks behind Suspense. The header can render independently during streaming, but Next 15 buffers a cold ISR response until generation finishes. A warm hit serves the complete page. After five minutes the first visitor can receive the prior version while Next regenerates it. This is a revalidation interval, not an immediate publication deadline.

A missing slug returns the not-found view. A missing integration displays the noindex unavailable page. A failed upstream fetch throws so ISR can retain the last good page. On a cold miss this can produce HTTP 500. The next request retries. Check runtime logs if failures persist.

For Notion-hosted files the HTML references `/media/<slug>/<block>?v=<edit time>`. The handler resolves the block only within that article. It streams supported still images to the Next optimizer and issues uncached temporary redirects for GIFs and attachments. When a Notion storage domain changes, verify ownership before updating the allowlist in `lib/media.mjs`. External images retain their original URLs. Notion supplies no intrinsic dimensions, so the renderer probes the first 4 KiB on supported hosts and caches the dimensions by block revision. A failed probe uses the prior 500 × 300 fallback.

## Local production check

Use a fresh production build with no other Next process sharing its output. The fixture intentionally fails the first request to one article. A simulated error in the server logs is expected. Rebuild before repeating so the retry article is uncached.

```sh
npm run build
NOTION_TOKEN=fixture NOTION_PROJECTS_DB_ID=media-sample node --require ./docs/phase-7/fixture.cjs node_modules/.bin/next start -H 127.0.0.1 -p 35430
```

In another terminal run `node docs/phase-7/check.mjs`. The check verifies a page cache hit, signature removal, image dimensions, real resizing, lazy embeds, GIF redirects, cross-article access and failure recovery. Keep a different database ID per fixture. The [article UI check](../phase-2-4/README.md) covers reading layout and rich text.
