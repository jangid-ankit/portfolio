# Phase 2.5 · Keyboard access and motion

The first Tab reveals a skip link to the portfolio controls. A visible focus outline follows keyboard navigation.

Live, draggable models remain the default. With reduced motion enabled (`prefers-reduced-motion: reduce`), the page starts with the existing still previews and skips loading the 3D assets. If WebGL or a model is unavailable, its still preview remains in place.

> **Note:** The manual `"Animated 3D previews"` play/pause toggle introduced in this phase was later removed in [PR #1](https://github.com/jangid-ankit/portfolio/pull/1); keyboard navigation and `prefers-reduced-motion` handling remain active.

## Verification

Run with Chrome and playwright-core available against a local server.

```sh
node docs/phase-2-5/check-motion.cjs http://localhost:3000
```

The check covers keyboard focus and activation, the control layout at seven widths, reduced-motion network requests and live system preference changes. It passed on the development server and a production build. The [Work grid](../phase-2-1/check-grid.cjs) and [thumbnail fallback](../phase-1-5/check-thumbnails.cjs) tests also passed in production.
