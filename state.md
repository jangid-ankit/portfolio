# Portfolio handoff

Updated 2027-01-01. Production and main are at `5330803` after Phases 7 and 8. All four articles returned cache hits and 39 images decoded. Speed Insights remains opt-in. See [AGENTS.md](AGENTS.md) before editing.

## In progress

[PR #2](https://github.com/transientperpetual/portfolio/pull/2) is open on `ci/required-preview-checks`. All three jobs passed at `b1d0323`, including the protected Vercel test against four real articles. The GitHub automation secret is configured and working.

**Pending owner action** — GitHub reported no active rules on `main` at the last check. Follow [the ruleset activation steps](.github/rulesets/README.md#activate-or-update-the-ruleset) and confirm the checks appear as required on the PR. Check the latest run before merging. Use [dev.md](dev.md) for release verification.

## Planned work

After PR checks, revisit HDR size (6.3) and GLB geometry (6.4). Preserve the current assets for visual comparisons.

## Baseline to preserve

- [Preview loading](docs/phase-1-5/README.md) and [Notion caching](docs/phase-1-7/README.md) are implemented. Phase 5 compared `e138ff1` with `7270ffb`. Median initial phone transfer fell from 6.09 to 3.73 MB and first model draw from 5,661 to 3,714 ms. After scrolling, transfer reached 5.98 MB.
- [Responsive cards](docs/phase-2-1/README.md) addressed the overflow reported in Phase 1.8. Phase 5 found no horizontal overflow in either view at the nine tested widths from 320 to 1440 px.
- [Article layout](docs/phase-2-4/README.md), [motion controls](docs/phase-2-5/README.md), [search and sharing](docs/phase-3/README.md) and [CI verification](.github/workflows/nextjs.yml) are in local main.

When handing off, refresh the date and revision, replace stale status, and record the next concrete step, relevant files and outstanding checks. Keep proposed ideas separate from agreed work.
