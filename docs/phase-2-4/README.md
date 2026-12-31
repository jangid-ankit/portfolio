# Phase 2.4 · Project reading layout

[Phone preview](article-390.png) · [Desktop preview](article-1440.png)

These screenshots use sample text and dates from the local fixture. The site continues to read published projects from Notion.

The article column is capped at 672 CSS pixels. Body text scales from 16 to 18 pixels. The title is the only first-level heading. Adjacent list items share a list, long URLs wrap, and wide equations and code scroll inside the column.

## Local verification

Run a production build and start a separate local server with the sample Notion responses.

```sh
npm run build
NOTION_TOKEN=fixture NOTION_PROJECTS_DB_ID=db node --require ./docs/phase-2-4/fixture.cjs node_modules/.bin/next start -H 127.0.0.1 -p 3459
```

With Chrome and playwright-core available, run the following in a second terminal.

```sh
node docs/phase-2-4/check-article.cjs http://127.0.0.1:3459
```

The check covers seven viewport widths from 320 to 1440 pixels, lists, formatted quotes, math, Mermaid, return navigation and an unknown project. An optional second argument sets an existing directory for screenshots.
