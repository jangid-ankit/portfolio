# Phase 1.2 · Local environment lighting

[ProjectCanvas](../../components/work/ProjectCanvas.tsx) now loads the existing Venice sunset HDR from the site. The model and lighting requests start together when a thumbnail comes within 240 CSS pixels of the viewport. All four canvases use the same lighting file. The crash guard retains intensity 1.2 and the other three retain 0.6.

## Results

Medians from [six cold loads](runs.csv) using the [Phase 0 test profiles](../baseline/README.md). The comparison uses [Phase 1.1](../phase-1-1/README.md) at commit `2f66d12`. Times start at navigation.

| Metric | Desktop before | Desktop after | Phone before | Phone after |
| --- | ---: | ---: | ---: | ---: |
| Lighting response complete | 1.46 s | 0.09 s | 3.60 s | 3.05 s |
| First WebGL draw across visible thumbnails | 1.60 s | 0.59 s | 3.82 s | 3.86 s |
| All visible thumbnails started drawing | 1.90 s | 0.81 s | 3.82 s | 3.86 s |
| Initial transfer | 6.09 MB | 6.09 MB | 3.86 MB | 3.86 MB |
| Layout shift | 0 | 0 | 0 | 0 |

The desktop result benefits from localhost delivery. Actual hosting latency will affect the gain. Phone first-draw times overlapped across runs. The HDR finished earlier, but the crash guard model and its Draco decoder were still loading. Starting the decoder early in a separate test gave no clear improvement over Phase 1.1, so the decoder configuration stays unchanged.

## Verification

- The previous preset redirected from raw.githack.com to raw.githubusercontent.com. The site now serves one local HDR response for all four thumbnails. The original 1,397,783 bytes are unchanged.
- [Next.js configuration](../../next.config.ts) gives this file a seven-day cache lifetime. A second navigation in the same Chrome context transferred zero HDR bytes. If replacing the file, change the URL to refresh cached copies immediately. Static hosts that ignore Next.js headers need their own cache policy.
- At matched poses, all four 320 × 240 canvas captures matched pixel for pixel. Only the visual comparison held the embedded animation clips still and fixed the animation time step. Timing runs used normal playback.
- All four thumbnails passed rotation, mouse and touch drag, and snap-back checks. Scrolling paused offscreen drawing and resumed it on return. Switching tabs restored the canvases without duplicate model downloads or page errors.
- The local production build used the same temporary empty Notion response as Phase 0. Phone results use Chrome emulation and the Mac GPU.
