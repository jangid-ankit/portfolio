# Portfolio handoff

Updated 2027-01-01 against local `main` at `7270ffb`. See [AGENTS.md](AGENTS.md) for architecture and commands. Check `git status --short --branch` and `git log -5 --oneline` before resuming. At review time local main was 14 commits ahead of the local `origin/main` reference.

## In progress

**Phase 5 benchmark documentation is local and untracked.** The `docs/phase-5/` directory contains a report, four screenshots, `runs.csv` and `summarize.mjs`. The measurements are complete. Review the files together before including them in a commit. A fresh clone will lack them until they are tracked and shared.

From the repository root, reproduce the report table with `node docs/phase-5/summarize.mjs docs/phase-5/runs.csv`. The output matched the report on 2027-01-01. This rechecks the recorded data only.

No application edits were pending at review time. No open GitHub issues or pull requests surfaced in the repository search.

## Planned work

No next feature or release date is recorded. The following are candidates for discussion.

- **Reduce initial mobile transfer.** [Phase 1.8](docs/phase-1-8/README.md) identifies the crash guard GLB and shared HDR as the largest targets. Together they still account for 3.24 MB of 3.73 MB on the emulated phone. Compare visual fidelity, first draw and bytes before and after scrolling if changing either asset.
- **Validate beyond local emulation.** The Phase 5 comparison used local production builds and Chrome phone emulation. Real-device performance, deployed hosting and live Notion article caching remain unmeasured by that benchmark.

## Baseline to preserve

- [Preview loading](docs/phase-1-5/README.md) and [Notion caching](docs/phase-1-7/README.md) are implemented. Phase 5 compared `e138ff1` with `7270ffb`. Median initial phone transfer fell from 6.09 to 3.73 MB and first model draw from 5,661 to 3,714 ms. After scrolling, transfer reached 5.98 MB.
- [Responsive cards](docs/phase-2-1/README.md) addressed the overflow reported in Phase 1.8. Phase 5 found no horizontal overflow in either view at the nine tested widths from 320 to 1440 px.
- [Article layout](docs/phase-2-4/README.md), [motion controls](docs/phase-2-5/README.md), [search and sharing](docs/phase-3/README.md) and [CI verification](.github/workflows/nextjs.yml) are in local main.

When handing off, refresh the date and revision, replace stale status, and record the next concrete step, relevant files and outstanding checks. Keep proposed ideas separate from agreed work.
