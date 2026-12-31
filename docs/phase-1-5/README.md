# Phase 1.5 · Keep thumbnail failures local

A missing control system GLB reproduced the null event listener error seen in the [baseline](../baseline/README.md). All four links and the rest of the homepage disappeared. With WebGL disabled, four empty canvases remained.

[ProjectThumbnail](../../components/work/ProjectThumbnail.tsx) now checks WebGL 2 support once on first approach, loads each project independently, and passes the actual card element to Fiber for pointer events. Each [canvas](../../components/work/ProjectCanvas.tsx) mounts when its assets are ready. A tab switch during loading can reuse the pending request. Each model is memoized so pausing the canvas doesn't rebuild the assembly.

| Test in Chrome | Result |
| --- | --- |
| Normal load | Four live models, zero preview requests |
| Control system GLB held open | Other three models start drawing independently |
| Control system GLB returns 404 | Only that card displays its captured preview |
| HDR returns 404 | Four live models with ambient light and the existing spotlight |
| Shared Draco WASM returns 404 | Four captured previews |
| WebGL 2 unavailable | Four captured previews, zero model, lighting or decoder requests |

All four project links remained available. The PNGs in [public/previews](../../public/previews/) are 320 × 240 captures of the original models from the matched-pose tests. They total 93 KB. A failed network request still appears in the browser console. No uncaught page errors occurred in the checks above.

## Repeat the failure checks

With Chrome installed and a local production server running, use a temporary installation of Playwright Core. Pass the server URL as the last argument if it uses a different port.

```sh
tools_dir=$(mktemp -d)
npm install --prefix "$tools_dir" playwright-core@1.66.1
NODE_PATH="$tools_dir/node_modules" node docs/phase-1-5/check-thumbnails.cjs http://localhost:3000/
```

The [script](check-thumbnails.cjs) checks the normal load and four failures. For the separate slow-load check, hold the control system request while the other cards start drawing. Switch to Tech Stack, release the request, and switch back to Work. All four should animate again.

## Measured cost

Next.js reports 110 kB of first-load JavaScript for the homepage. Chrome still downloads the deferred code as cards approach the viewport. These are medians from [six cold loads](runs.csv) compared with [Phase 1.3](../phase-1-3/README.md), before code splitting.

| Metric | Desktop before | Desktop now | Phone before | Phone now |
| --- | ---: | ---: | ---: | ---: |
| Total JavaScript transferred | 420 KB | 405 KB | 420 KB | 386 KB |
| First draw by any model | 234 ms | 315 ms | 3,745 ms | 3,812 ms |
| All visible models drawing | 623 ms | 570 ms | 3,745 ms | 3,812 ms |
| Layout shift | 0 | 0 | 0 | 0 |

Desktop completed all four sooner in these runs, though the first model appeared later. The phone had only the crash guard in view and took 67 ms longer. The sample is too small to establish a phone speedup. See the [baseline conditions](../baseline/README.md) for the Chrome phone emulation and temporary empty Notion response used for production measurements.

## Visual and interaction checks

All twelve matched-pose captures were pixel-identical to Phase 1.3. Mouse and emulated touch drags, snap-back, rapid tab changes, offscreen pause and resume, and simulated WebGL context loss followed by restoration passed in Chrome. The interaction checks used a fixed clip time for snap-back comparisons. Physical phone behavior remains unverified.
