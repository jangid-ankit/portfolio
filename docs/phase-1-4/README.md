# Phase 1.4 · Defer 3D JavaScript

[ProjectThumbnail](../../components/work/ProjectThumbnail.tsx) now observes each card before loading the renderer. The heading, tabs, project links and empty thumbnail frames render independently of Three.js. Within 240 CSS pixels of the viewport, the browser starts fetching the model, lighting and JavaScript together. The [renderer](../../components/work/ProjectCanvas.tsx) shares the camera, controls, rotation, Draco decoder and HDR loader across the four projects.

## Bundle size and actual traffic

Next.js estimates **109 kB of first-load JavaScript**, down from 402 kB in [Phase 1.3](../phase-1-3/README.md) at `2e23b15`. Deferred JavaScript still counts toward network traffic whenever a card is close enough to load.

| Chrome transfer | Phase 1.3 | Phase 1.4 |
| --- | ---: | ---: |
| Homepage scripts listed in the initial build manifest | 408 KB | 112 KB |
| Total JS with all four desktop thumbnails visible | 420 KB | 405 KB |
| Total JS with the first phone thumbnail visible | 420 KB | 385 KB |
| Desktop HTTP requests | 28 | 34 |
| Phone HTTP requests | 21 | 23 |

Chrome transfer sizes include HTTP overhead. Total JS counts all downloaded JavaScript through the measurement window, including the Draco wrapper. WebAssembly and model data are excluded. At 390 × 480 before scrolling, Chrome requested only the six initial scripts and no renderer, GLBs, decoder or HDR.

## Timing

Medians from [six cold loads](runs.csv) using the [baseline conditions](../baseline/README.md). The phone profile is emulated. The production build used a temporary empty Notion response for project listing.

| Metric | Desktop before | Desktop after | Phone before | Phone after |
| --- | ---: | ---: | ---: | ---: |
| First draw by any model | 234 ms | 373 ms | 3,745 ms | 3,704 ms |
| Crash guard first draw | 623 ms | 373 ms | 3,745 ms | 3,704 ms |
| All visible thumbnails drawing | 623 ms | 524 ms | 3,745 ms | 3,704 ms |
| Largest contentful paint | 44 ms | 40 ms | 288 ms | 304 ms |
| Layout shift | 0 | 0 | 0 | 0 |

Desktop now draws the first card first. Previously, a different model often appeared while the crash guard loaded. The earliest draw moved later by 139 ms, while the complete set appeared 99 ms sooner. Small differences in phone timing should be treated as inconclusive.

## Verification

All twelve matched-pose captures (three per model) were pixel-identical to Phase 1.3, with the same geometry and draw counts. Camera settings, gesture limits and lighting intensities are preserved. The crash guard has no embedded clips and still rotates via the shared frame callback.

[Phase 1.5](../phase-1-5/README.md) changes the startup sequence to isolate slow and failed loads. Its measurements describe the current implementation.
