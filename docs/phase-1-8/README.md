# Phase 1.8 · Homepage performance

**The emulated phone loaded 2.36 MB less before scrolling, and its first model started drawing 1.92 seconds sooner.** All four models still rotate and respond to dragging. Loading the remaining projects on scroll brings the total to 5.98 MB, a saving of 112 KB across the full page.

## Results

[12 cold loads](runs.csv) on 31 December 2026. Each column shows the median of three runs. The original is `e138ff1`, rebuilt alongside `d6ecb9b` to limit differences in browser and network conditions.

| Metric | Original desktop | Current desktop | Original phone | Current phone |
| --- | ---: | ---: | ---: | ---: |
| Initial transfer | 6.09 MB | 5.97 MB | 6.09 MB | 3.73 MB |
| Transfer after all four projects | 6.09 MB | 5.97 MB | 6.09 MB | 5.98 MB |
| Initial JS transferred | 419 KB | 405 KB | 419 KB | 386 KB |
| Initial HTTP requests | 28 | 32 | 24 | 21 |
| First contentful paint | 32 ms | 36 ms | 284 ms | 228 ms |
| Largest contentful paint | 32 ms | 36 ms | 284 ms | 244 ms |
| Cumulative layout shift | 0 | 0 | 0 | 0 |
| First WebGL draw, any model | 1,322 ms | 324 ms | 5,706 ms | 3,791 ms |
| Crash guard first draw | 1,322 ms | 528 ms | 5,706 ms | 3,791 ms |
| Initially active models | 4 | 4 | 4 | 1 |
| Initial WebGL calls per second | 25,940 | 7,004 | 25,936 | 839 |

On desktop all four models started drawing within 609 ms, down from 1,680 ms. Splitting the renderer added four requests. Desktop LCP increased by 4 ms with overlapping samples. The [original Phase 0 runs](../baseline/README.md) measured 2,156 ms for the first desktop draw and 5,670 ms on the phone. The old desktop timing varied with the remote lighting host. The current build serves lighting from localhost in this test, so deployed gains will depend on the host.

The 73% drop in desktop draw calls had little effect on measured main-thread work. A separate three-second desktop sample recorded 126 ms of task time per second on Work before and 122 ms/s after. Tech Stack was below 1 ms/s in both builds. The phone's 97% reduction in initial draw calls comes mainly from pausing the three offscreen cards.

## Checks and remaining work

- The original reported a null event listener target in every cold load. The current build had no page errors or failed requests across six runs. The [five normal and fallback checks](../phase-1-5/check-thumbnails.cjs) passed.
- At 390 × 480 the browser requested zero 3D assets before scrolling. At 390 × 844 only the crash guard started. Scrolling down and back loaded each model once, with no draws during half-second samples for fully offscreen canvases.
- All four models passed rotation, mouse and emulated touch drag, snap-back and tab-switch checks. The snap-back test held embedded clips at a fixed pose so the opening Pi case would not skew the comparison. Performance measurements used normal playback.
- Compared twelve 320 × 240 captures to the unbatched [Phase 1.3 reference](../phase-1-3/README.md) at matching poses. At most eight of 76,800 pixels changed in any capture.
- Work still overflows by 24 px at 320 px, 35 px at 1024 px and 9 px at 1100 px. Work fit at 360, 390, 768, 1152, 1200 and 1440 px. Tech Stack fit all nine widths. The next UI pass should address the fixed 320 px cards and the jump from one to three columns in [WorkSection](../../components/work/WorkSection.tsx).
- At the phone viewport the 1.84 MB crash guard and 1.40 MB lighting file account for 87% of the initial transfer. They are the largest remaining targets for a future asset optimization pass.

| Full-page captures after loading all projects | Desktop | Phone width |
| --- | --- | --- |
| Work | [Desktop](desktop.png) | [Phone](mobile.png) |
| Tech Stack | [Desktop](desktop-tech.png) | [Phone](mobile-tech.png) |

## What changed

- [Viewport loading](../phase-1-1/README.md) starts a card up to 240 CSS pixels before it comes into view. A loaded model pauses offscreen and resumes without downloading again.
- [Lighting](../phase-1-2/README.md) and [Draco decoding](../phase-1-3/README.md) now use local files. The four GLBs and the HDR itself are unchanged.
- [Geometry batching](../phase-1-3/README.md) cut the four models from 433 to 117 draws per frame. The measured cost was 16.3 MB of extra CPU-side buffers with all four loaded. The triangle count stayed at 973,117 per frame across all four.
- [Deferred JavaScript](../phase-1-4/README.md) cut the homepage's Next.js first-load estimate from 401 to 110 kB. Browsers still download the renderer near a thumbnail. [Failure handling](../phase-1-5/README.md) keeps the remaining cards usable if one model fails.
- [Responsive portraits and system fonts](../phase-1-6/README.md) removed two unused font downloads and reduced the size of the LCP image.
- [Notion caching and diagram loading](../phase-1-7/README.md) apply to project pages. Their effects are measured separately from the homepage.

## Repeating the measurement

The [script](measure.cjs) writes a CSV to standard output and diagnostics to standard error. With Chrome installed, run `npm run build` and `npm start` from the repository root. In a second terminal, run the following commands.

```sh
tools_dir=$(mktemp -d)
npm install --prefix "$tools_dir" playwright-core@1.66.1
NODE_PATH="$tools_dir/node_modules" node docs/phase-1-8/measure.cjs http://127.0.0.1:3000/ > "$tools_dir/runs.csv"
```

To compare two builds, pass the original homepage URL as the second argument. The script alternates their order across runs. It expects the current project layout, four GLBs and a working WebGL 2 context. For a future layout change, revisit the expected initial canvas counts and phone scroll offsets.

- Each profile used three fresh Chrome contexts per version with the HTTP cache cleared. Desktop ran at 1440 × 900, DPR 1, unthrottled. The emulated phone ran at 390 × 844, DPR 3, touch, 4× CPU slowdown, 80 ms latency and 10/2 Mbps down/up. Both used the Mac GPU.
- Measurements used local production builds, Node 22.21, Next 15.3.8, Chrome 159 and Playwright Core 1.66.1. The original checkout used an empty Notion response because the build otherwise needs credentials. The current version built without credentials or a stub. No live article content was measured.
- Initial transfer counts completed HTTP responses including headers, scripts, WASM and project prefetches. After at least five renders per initial canvas and one second to settle, the script counts WebGL calls for two seconds. It then scrolls the phone to 875 CSS pixels and the bottom, confirming that all four models draw and each GLB is requested once. Blank timing cells indicate deferred models.
- A first draw marks the start of WebGL work. A frame can appear on screen later. Draw counts measure submissions. Battery life, GPU time and physical phone performance were outside this test.
