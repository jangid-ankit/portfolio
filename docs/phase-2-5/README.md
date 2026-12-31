# Phase 2.5 · Keyboard access and motion

The first Tab reveals a skip link to the portfolio controls. A visible focus outline follows keyboard navigation. The Work view includes an “Animated 3D previews” toggle. Space or Enter switches all four previews together.

Live, draggable models remain the default. With reduced motion enabled, the page starts with the existing still previews and skips loading the 3D assets. Selecting stills unmounts the canvases. Returning to live previews starts the animations again using cached assets. The choice lasts across Work and Tech Stack switches until the page unmounts or the system preference changes. If WebGL or a model is unavailable, its still preview remains in place even with animation enabled.

## Verification

Run with Chrome and playwright-core available against a local server.

```sh
node docs/phase-2-5/check-motion.cjs http://localhost:3000
```

The check covers keyboard focus and activation, the control layout at seven widths, reduced-motion network requests and live system preference changes. It passed on the development server and a production build. The [Work grid](../phase-2-1/check-grid.cjs) and [thumbnail fallback](../phase-1-5/check-thumbnails.cjs) tests also passed in production.
