# Phase 2.2 · Homepage typography and spacing

[Phone](work-390.png) · [Tablet](work-768.png) · [Desktop](work-1440.png)

The opening sentence now stands apart from the biography. The name, active section and link interactions share a blue accent. Project captions distinguish titles from descriptions while keeping the model drag area separate from the link.

The four social links have accessible names and 44 × 44 CSS pixel targets. Work and Tech Stack expose their selected state through `aria-pressed`. Essays links directly to Substack.

## Production checks

- Ran the [grid check](../phase-2-1/check-grid.cjs) at 19 widths with live models and fallback previews. Ran the [thumbnail checks](../phase-1-5/check-thumbnails.cjs) with normal loading, missing assets and WebGL disabled.
- Loaded the homepage in Chrome at 320, 390, 768, 1024, 1100 and 1440 CSS pixels. Recorded zero layout shift while scrolling through Work and no horizontal overflow on Tech Stack. Captured screenshots after scrolling to all four models.
- At an emulated 390 × 844 viewport, the first frame starts at 813 px. Only the crash guard loads initially. The remaining three models load on approach and offscreen canvases pause.
- Checked keyboard focus order through the social links, portrait control and section controls at 320 px. Enter activates Tech Stack.
- Verified automatic rotation, drag and return after release on all four models with emulated touch and mouse input. Switching back to Work restored rendering.
