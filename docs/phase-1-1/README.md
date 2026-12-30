# Phase 1.1 · Load and animate thumbnails by visibility

[ProjectCanvas](../../components/work/ProjectCanvas.tsx) reserves each thumbnail's existing space and starts loading the scene within 240 CSS pixels of the viewport. React Three Fiber runs continuously while the thumbnail is visible and stops when it leaves view. The scene stays in memory so it can resume without fetching the model again. Browsers without IntersectionObserver retain the original eager behavior.

## Cold homepage loads

Medians from [six measured runs](runs.csv) using the [Phase 0 profiles and measurement procedure](../baseline/README.md). Sampling began after the initially visible canvases had drawn at least five active frames and settled for one second. Blank first-draw cells in the CSV indicate models deferred until scrolling.

| Metric | Phone before | Phone after | Desktop before | Desktop after |
| --- | ---: | ---: | ---: | ---: |
| Initial transfer | 6.09 MB | 3.86 MB | 6.09 MB | 6.09 MB |
| Model files requested | 4 | 1 | 4 | 4 |
| First WebGL draw | 5.67 s | 3.82 s | 2.16 s | 1.60 s |
| Draw calls per second | 25,928 | 839 | 25,924 | 25,905 |
| Largest contentful paint | 292 ms | 312 ms | 52 ms | 36 ms |
| Layout shift | 0 | 0 | 0 | 0 |

At 390 × 844, only the guard intersects the initial viewport. Deferring the other three saves 2.23 MB initially. Scrolling through all four still downloads every model. At 1440 × 900, all four are at least partially visible. The desktop draw count and transfer remain essentially unchanged. Remote HDR response time varies, so timing differences across three runs are indicative.

## Interaction checks

- At scroll offsets of 0, 175, 475 and 875 CSS pixels on the phone profile, Chrome had requested one, two, three and four models respectively. Each preloaded but fully offscreen canvas recorded zero draws in a 500 ms sample.
- Scrolling to the bottom paused the guard. Returning to the top resumed it and paused the other three. Each model downloaded once. A 390 × 480 viewport also exercised repeated stops and restarts with no visible canvases.
- Each model rotated automatically, responded to mouse and emulated touch drags, and returned toward its starting pose on release. Switching to Tech Stack removed the canvases and switching back restored rotation. No canvas initialization errors surfaced in these runs.

The tests used a local production build with the same temporary empty Notion database as Phase 0. The phone profile uses the Mac GPU. Draw calls measure submitted work, not actual GPU time or battery consumption.
