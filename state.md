# Portfolio handoff

Updated 2027-01-01. Production and main are at `7100230` after Phase 6.1–6.2. The deployed checks passed for all four articles, responsive layouts, fallback previews and repeat-visit caching. See [AGENTS.md](AGENTS.md) before editing.

## In progress

Branch `perf/article-rendering-and-web-vitals` implements [Phase 7](docs/phase-7/README.md) and [Phase 8](docs/phase-8/README.md). Local checks cover ISR cache hits, image sizing, stable URLs, transient error recovery, SEO, article navigation, layout and motion. Speed Insights is opt-in. The [hosted comparison](docs/phase-8/README.md#hosted-comparison) covers production and preview before the footer fix. All four articles returned Vercel cache hits. All 39 images decoded.

## Planned work

Recheck homepage LCP under comparable hosting conditions. The protected preview was slower to serve the homepage. Check article CLS after release. Keep production unchanged until approved. After Phases 7 and 8, revisit HDR size (6.3) and GLB geometry (6.4). Preserve the current assets for visual comparisons.

## Baseline to preserve

- [Preview loading](docs/phase-1-5/README.md) and [Notion caching](docs/phase-1-7/README.md) are implemented. Phase 5 compared `e138ff1` with `7270ffb`. Median initial phone transfer fell from 6.09 to 3.73 MB and first model draw from 5,661 to 3,714 ms. After scrolling, transfer reached 5.98 MB.
- [Responsive cards](docs/phase-2-1/README.md) addressed the overflow reported in Phase 1.8. Phase 5 found no horizontal overflow in either view at the nine tested widths from 320 to 1440 px.
- [Article layout](docs/phase-2-4/README.md), [motion controls](docs/phase-2-5/README.md), [search and sharing](docs/phase-3/README.md) and [CI verification](.github/workflows/nextjs.yml) are in local main.

When handing off, refresh the date and revision, replace stale status, and record the next concrete step, relevant files and outstanding checks. Keep proposed ideas separate from agreed work.
