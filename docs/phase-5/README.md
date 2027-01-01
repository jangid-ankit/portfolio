# Phase 5 · Final homepage benchmark

**On the emulated phone, the first model began drawing 1.95 seconds sooner and the initial download fell by 2.36 MB (39%).** One model starts on arrival. The other three load as the visitor scrolls. After viewing every project, the phone downloaded 5.98 MB, about 110 KB less than before.

## Paired production runs

[Raw measurements](runs.csv) from 31 December 2026. The original is `e138ff1` and the final build is `7270ffb`. Each cell is the median of three cold loads. MB and KB are decimal.

| Median | Original desktop | Final desktop | Original phone | Final phone |
| --- | ---: | ---: | ---: | ---: |
| Initial transfer (MB) | 6.09 | 5.98 | 6.09 | 3.73 |
| After scrolling (MB) | 6.09 | 5.98 | 6.09 | 5.98 |
| Initial JS (KB) | 418.6 | 407.2 | 418.6 | 388.0 |
| Initial requests | 28 | 31 | 24 | 21 |
| FCP (ms) | 28 | 44 | 288 | 240 |
| LCP (ms) | 28 | 44 | 300 | 256 |
| CLS | 0.000 | 0.000 | 0.000 | 0.000 |
| First model draw (ms) | 1466 | 273 | 5661 | 3714 |
| Crash guard draw (ms) | 1466 | 460 | 5661 | 3714 |
| Initially drawing models | 4 | 4 | 4 | 1 |
| WebGL draw calls/s | 25931 | 7007 | 25933 | 839 |

### What changed

- **Desktop rendering.** The Pi case drew first on all three final runs. The crash guard itself went from 1,466 to 460 ms, and the last of the four models started at 566 ms, down from 1,826 ms. Local lighting removes a remote fetch that varied considerably in the original. Public hosting will affect these timings.
- **Desktop trade-off.** The final build made three more initial requests. Median first contentful paint (FCP) and largest contentful paint (LCP) were each 16 ms later. LCP ranged from 28–36 ms originally and 32–56 ms after the changes. Cumulative layout shift (CLS) was zero across all runs.
- **Phone loading.** The crash guard and lighting still account for 3.24 MB of 3.73 MB on arrival. Most of the saving comes from deferring models. Their GLB files are unchanged. The full set totals 4.07 MB.
- **JavaScript.** Next.js estimated 112 KB of first-load JS for the final homepage, down from 401 KB. Chrome still downloads the 3D renderer when a preview is nearby. The measured phone JS saving was 30.5 KB.
- **Reliability.** All six original runs logged a null event target during canvas setup. The final runs recorded no uncaught page errors or failed requests.

### Historical context

The [Phase 0 baseline](../baseline/README.md) recorded a first draw of 2.16 s on desktop and 5.67 s on mobile. The table uses freshly measured originals to reduce timing bias. The [Phase 1.8 results](../phase-1-8/README.md) put phone transfer at 3.73 MB and the first draw at 3.79 s. The subsequent UI and dependency changes retained those loading gains.

## Interaction and layout checks

All four models rotated, responded to mouse and emulated touch drags, and returned toward their resting angles after release. Embedded clips were held at a fixed pose for the drag comparison only. Timing runs used normal animation. Switching to Tech Stack removed the canvases and returning to Work restored them.

Each GLB loaded once during the phone scroll check. Fully offscreen canvases submitted zero draws during the half-second samples. The 73% reduction in desktop draw calls did not translate directly to CPU savings. A separate three-second sample measured 116 ms/s of main-thread task time on the original Work view and 110 ms/s on the final view. Tech Stack rounded to 0 ms/s on both. GPU time and battery consumption were not measured.

Neither view overflowed horizontally at 320, 360, 390, 768, 1024, 1100, 1152, 1200 or 1440 CSS pixels. The original Work grid overflowed at 320, 1024 and 1100 px.

| View | Original | Final |
| --- | --- | --- |
| Work | [Phone](../baseline/mobile.png) · [Desktop](../baseline/desktop.png) | [Phone after scrolling](mobile.png) · [Desktop](desktop.png) |
| Tech Stack | [Phone](../baseline/mobile-tech.png) · [Desktop](../baseline/desktop-tech.png) | [Phone](mobile-tech.png) · [Desktop](desktop-tech.png) |

## Method

The [measurement script](../phase-1-8/measure.cjs) alternated builds in Chrome 159 with fresh contexts and an empty HTTP cache. Desktop used 1440 × 900, DPR 1, unthrottled. Phone used 390 × 844, DPR 3, touch emulation, 4× CPU slowdown, 80 ms latency and 10/2 Mbps download/upload. Both ran on the same Mac GPU. No physical phone or deployed site was measured.

The original Next.js 15.3.8 build used an empty Notion reader. The final Next.js 15.5.31 build used no Notion credentials. Both used local servers. Production article payloads and cache behavior were outside this test.

The first draw marks the start of WebGL work and can precede a visible frame. After five renders per initial canvas and a one-second settling period, the script counted draw calls over two seconds. The phone then scrolled through all projects. Empty CSV timing fields indicate models deferred beyond the first viewport.

To repeat, use the [browser setup instructions](../phase-1-8/README.md#repeating-the-measurement) and serve the two production builds on separate ports. Pass the final URL first.

```sh
NODE_PATH="$tools_dir/node_modules" node docs/phase-1-8/measure.cjs http://127.0.0.1:3459/ http://127.0.0.1:3460/ > "$tools_dir/paired.csv"
node docs/phase-5/summarize.mjs "$tools_dir/paired.csv"
```
