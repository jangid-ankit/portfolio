# Phase 0 · Portfolio homepage

30 December 2026 · commit `e138ff1` · [Six cold loads](runs.csv)

Keep all four live, rotating, draggable thumbnails. Measure when they appear separately from the profile image, which accounted for Largest Contentful Paint (LCP) in every run.

| Median | Desktop | Emulated phone |
| --- | ---: | ---: |
| First contentful paint | 52 ms | 276 ms |
| LCP | 52 ms | 292 ms |
| Cumulative layout shift | 0 | 0 |
| First WebGL draw | 2.16 s | 5.67 s |
| All four canvases started drawing | 2.47 s | 6.14 s |
| HTTP requests | 28 | 24 |
| Transferred | 6.09 MB | 6.09 MB |

Desktop first draw ranged from 1.64 to 4.51 s. The remote lighting file finished 0.14–0.19 s before that draw in each desktop run. Mobile first draw ranged from 5.62 to 5.68 s. A first draw measures the start of WebGL work and may precede the visible model.

## Where the work goes

Four GLBs account for 4.07 MB transferred. The shared sunset HDR adds 1.40 MB. Together they account for about 90% of bytes. The remote HDR matched the file in public/ by SHA-1. Chrome also downloaded Draco decoder assets from gstatic. JavaScript transfers totaled 419 kB including the decoder wrapper. Next reported 401 kB first-load JS for the homepage.

| Model | Mobile top (CSS px) | Approx. draw calls per active frame |
| --- | ---: | ---: |
| Crash guard | 810 | 14 |
| Planter mechanics | 1170 | 122 |
| Planter control system | 1506 | 232 |
| Pi enclosure | 1842 | 65 |

Only 34 px of the first canvas appeared in the initial 844 px viewport. The three fully offscreen canvases accounted for about 97% of draw calls. All four continued submitting work at roughly 60 active frames per second each, about 25,900 calls per second combined. Draw counts describe workload, not GPU time or power consumption. In one separate desktop check, Chrome main-thread task time was 140 ms/s on Work and under 1 ms/s on Tech Stack over three seconds each.

**Measurement correction from [Phase 1.3](../phase-1-3/README.md).** The initial counter grouped two frames together, doubling the per-frame figures and halving the estimated frame rate. Sampling individual renders on the unchanged meshes confirmed these corrected counts. The measured draws per second and raw CSV remain unchanged.

## Interaction and layout

Chrome repeatedly logged a null addEventListener target in the canvas event connection during initialization. This also occurred without draw instrumentation. All four models rendered and each canvas captured the pointer during desktop drag tests. Check drag, snap-back and touch scrolling on a physical phone before closing the issue.

The Work page exceeded the viewport by 24 px at 320 px, 35 px at 1024 px and 9 px at 1100 px. No horizontal overflow appeared at 360, 390, 768, 1152, 1200 or 1440 px.

| Full-page captures | Desktop | Phone |
| --- | --- | --- |
| Work | [Desktop](desktop.png) | [Phone](mobile.png) |
| Tech Stack | [Desktop](desktop-tech.png) | [Phone](mobile-tech.png) |

## Measurement conditions

- Local production build using Node 22.21, Next 15.3.8, headless Chrome 159, Playwright Core 1.66.1 and Apple M4 Metal. Three fresh browser contexts per profile with cold HTTP cache, no scrolling during sampling. Desktop used 1440 × 900 at DPR 1, unthrottled. Phone used 390 × 844 at DPR 3, touch, 4× CPU slowdown, 80 ms latency and 10/2 Mbps down/up. Mobile GPU remained the Mac's.
- The original build compiled but Notion returned 401 during static parameter collection. In a temporary checkout only, getDatabase returned an empty list. The full app build manifest matched the original compiled manifest. Article rendering and real project prefetch payloads remain unmeasured. Desktop requested four project prefetches, mobile requested none. These are local lab results.
- Record Chrome Network.loadingFinished encoded lengths for HTTP(S) responses and PerformanceObserver paint and layout events. Count WebGL2 drawArrays, drawElements and their instanced variants per attached canvas. Group calls by animation frame. Wait for five active frames on each canvas, settle for one second, then sample two seconds. When testing lazy loading, sample the initial viewport separately and scroll through each project to verify all four.

## First Phase 1 experiment

Start each thumbnail shortly before it enters view and pause rendering fully offscreen. Keep the first visible model prioritized. Compare cold bytes, first draw, and idle draw calls against the CSV. Verify continuous visible rotation, drag, snap-back, scrolling and tab switching. Then test local lighting delivery and investigate the control system's draw count separately.
