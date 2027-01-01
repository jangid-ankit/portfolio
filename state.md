# Portfolio handoff

Updated 2027-01-01 on `perf/static-previews-asset-caching`, branched from local main at `ef83cc8`. See [AGENTS.md](AGENTS.md) for architecture and commands. Check `git status --short --branch` before resuming.

## In progress

- Phase 6.1 renders lazy PNG previews in the homepage HTML until the live models draw. The [thumbnail checks](docs/phase-1-5/check-thumbnails.cjs) now cover JavaScript disabled and a delayed GLB. Phase 1.5’s zero-preview-request measurement is historical.
- Phase 6.2 versions production asset URLs by content. [Check the generated assets](docs/phase-6/check-assets.mjs) against the matching production build. Development keeps original URLs.
- Local production checks passed for previews, fallback behavior, motion, layout, and fixture SEO. Next.js estimates 113 KB of first-load homepage JS, up from 112 KB. The new still images add transfer on a cold load.

## Planned work

Test the branch on a Vercel preview before merging. Verify real article navigation, preview-to-canvas transitions, mobile behavior and repeat-visit caching. Keep production unchanged until approved. Asset compression and article rendering changes remain proposals.

## Baseline to preserve

- [Preview loading](docs/phase-1-5/README.md) and [Notion caching](docs/phase-1-7/README.md) are implemented. Phase 5 compared `e138ff1` with `7270ffb`. Median initial phone transfer fell from 6.09 to 3.73 MB and first model draw from 5,661 to 3,714 ms. After scrolling, transfer reached 5.98 MB.
- [Responsive cards](docs/phase-2-1/README.md) addressed the overflow reported in Phase 1.8. Phase 5 found no horizontal overflow in either view at the nine tested widths from 320 to 1440 px.
- [Article layout](docs/phase-2-4/README.md), [motion controls](docs/phase-2-5/README.md), [search and sharing](docs/phase-3/README.md) and [CI verification](.github/workflows/nextjs.yml) are in local main.

When handing off, refresh the date and revision, replace stale status, and record the next concrete step, relevant files and outstanding checks. Keep proposed ideas separate from agreed work.
