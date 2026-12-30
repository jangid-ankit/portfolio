# Phase 1.3 · 3D geometry and draw calls

[Six cold loads](runs.csv) compared with [Phase 1.2](../phase-1-2/README.md), commit `1e02240`. All four interactive thumbnails use the original GLBs.

## Rendering work

The three CAD assemblies now [combine solid meshes](../../components/work/useBatchedParts.ts) that move together, using vertex colors for their different finishes. Transparent and outlined meshes stay separate. Each animated group retains its own transform. The crash guard keeps its original seven meshes and materials.

| Thumbnail | Draws per frame before | After | Triangles drawn per frame, both versions |
| --- | ---: | ---: | ---: |
| Crash guard | 14 | 14 | 179,182 |
| Planter mechanics | 122 | 58 | 273,932 |
| Planter control system | 232 | 22 | 367,064 |
| Pi enclosure | 65 | 23 | 152,939 |
| All visible | 433 | 117 | 973,117 |

These totals include shadow passes. Phase 0 originally used a second animation callback to delimit a frame. That grouped two renders together. For this comparison, a microtask counted calls at the end of each synchronous render. Both measurements agree on draws per second.

**Trade-off.** The nine combined meshes retain 16.3 MB of additional CPU-side vertex and index buffers when all models are loaded. The originals remain cached by the GLTF loader. The combined resources are disposed when Work unmounts. A paired desktop check alternated original and combined meshes in the same scene for four two-second samples each. Both ran at 60 fps. Median main-thread task time was 134 ms/s before and 132 ms/s after, with overlapping sample ranges. The demonstrated gain is fewer WebGL submissions. GPU time and battery use were not measured.

## Cold loads

| Median | Desktop before | Desktop after | Phone before | Phone after |
| --- | ---: | ---: | ---: | ---: |
| Draws per second | 25,910 | 7,005 | 838 | 838 |
| First WebGL draw | 589 ms | 234 ms | 3,863 ms | 3,745 ms |
| All visible canvases started | 813 ms | 623 ms | 3,863 ms | 3,745 ms |
| Transferred | 6.09 MB | 6.07 MB | 3.86 MB | 3.84 MB |
| Layout shift | 0 | 0 | 0 | 0 |

The initial phone viewport contains only the crash guard. The other three models benefit from batching as they scroll into view. Cold-load timings include local decoder delivery and vary with network conditions. The [Phase 0 profiles](../baseline/README.md) use Chrome on an Apple M4, an emulated phone, and a local production build with an empty Notion response in a temporary checkout.

## Decoder delivery

Next.js copies the glTF decoder from the installed Three.js package to `public/draco` for development and production builds. The three generated files are ignored by Git. The [Draco license](../../public/draco/LICENSE.txt) is tracked. The browser requested the WASM decoder and wrapper once, about 76 KB compressed together versus 101 KB from the previous external host. No external network requests appeared on the test homepage.

## Visual and interaction checks

- Compared three poses for each model at 320 × 240, with a fixed time step and animation clips sampled at 0.5, 1.7 and 3.35 seconds. At most 8 of 76,800 pixels differed in a capture. At most two pixels differed by 20 or more in any channel.
- Tested automatic rotation, mouse and emulated touch drag, snap-back, switching tabs, offscreen pause and resume. The snap-back comparison held the embedded clips still so the Pi enclosure opening during a drag could not distort the comparison. Normal playback was enabled during performance runs.
- The small-viewport test started with no model downloads and resumed the first model on three successive scrolls. Removing IntersectionObserver in the browser test rendered all four thumbnails.
