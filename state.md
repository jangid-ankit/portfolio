# Portfolio handoff

Updated 2027-01-01. Main is at `fdc9a9b` on `jangid-ankit/portfolio` after transferring from `transientperpetual/portfolio`, merging [PR #1](https://github.com/jangid-ankit/portfolio/pull/1) (default Ducati portrait, removed `"legally licensed"` portrait, and removed the 3D motion toggle), and activating the `main` branch ruleset. Speed Insights remains opt-in. See [AGENTS.md](AGENTS.md) before editing.

## In progress

None. `VERCEL_AUTOMATION_BYPASS_SECRET` and the `main` branch ruleset (`verify`, `preview`, `hosted-preview`) are active on `jangid-ankit/portfolio`. Use [dev.md](dev.md) for release verification.

## Planned work

After PR checks, revisit HDR size (6.3) and GLB geometry (6.4). Preserve the current assets for visual comparisons.

## Baseline to preserve

- [Preview loading](docs/phase-1-5/README.md) and [Notion caching](docs/phase-1-7/README.md) are implemented. Phase 5 compared `e138ff1` with `7270ffb`. Median initial phone transfer fell from 6.09 to 3.73 MB and first model draw from 5,661 to 3,714 ms. After scrolling, transfer reached 5.98 MB.
- [Responsive cards](docs/phase-2-1/README.md) addressed the overflow reported in Phase 1.8. Phase 5 found no horizontal overflow in either view at the nine tested widths from 320 to 1440 px.
- [Article layout](docs/phase-2-4/README.md), [motion controls](docs/phase-2-5/README.md), [search and sharing](docs/phase-3/README.md) and [CI verification](.github/workflows/nextjs.yml) are in local main.

When handing off, refresh the date and revision, replace stale status, and record the next concrete step, relevant files and outstanding checks. Keep proposed ideas separate from agreed work.
