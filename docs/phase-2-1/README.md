# Phase 2.1 · Responsive Work grid

The [grid](../../components/work/WorkSection.tsx) uses one column below 640 px, two from 640 px and three from 1024 px. Each [project card](../../components/work/ProjectCard.tsx) reserves a 4:3 frame up to 320 × 240 CSS pixels. Captions set their own height so wrapped titles or descriptions leave space before the next row. The project link stays separate from the model's drag area.

The intro now separates the portrait and text with a flexible layout and a 48 px minimum gap on tablets and desktop. The text column can use up to 704 px. The previous 200 px of fixed padding left only 272 px for text at a 768 px viewport.

| Viewport width | Columns | Frame | Previous overflow | Current overflow |
| --- | ---: | ---: | ---: | ---: |
| [320 px](work-320.png) | 1 | 272 × 204 | 24 px | 0 |
| 390 px | 1 | 320 × 240 | 0 | 0 |
| [768 px](work-768.png) | 2 | 320 × 240 | 0 | 0 |
| [1024 px](work-1024.png) | 3 | 304 × 228 | 35 px | 0 |
| 1100 px | 3 | 320 × 240 | 9 px | 0 |
| 1440 px | 3 | 320 × 240 | 0 | 0 |

[Previous measurements](../phase-1-8/README.md) used the same CSS widths. The full-page screenshots here were taken after scrolling through all four projects.

## Checks

- [Grid checks](check-grid.cjs) passed across 19 widths from 320 to 1440 px with both live canvases and fallback images.
- Six fresh Chrome contexts recorded zero layout shift. All four GLBs loaded once each by the end of each scroll. The 320 × 640 viewport initially requested none, 390 × 844 requested one, and 768 × 1024 requested all four because the second row was already visible.
- Rotation, mouse and emulated touch drag, snap-back, pausing offscreen and changing tabs passed. Physical phone behavior remains unverified.

To repeat the grid checks, run a production server and use Chrome with a temporary Playwright Core installation.

```sh
tools_dir=$(mktemp -d)
npm install --prefix "$tools_dir" playwright-core@1.66.1
NODE_PATH="$tools_dir/node_modules" node docs/phase-2-1/check-grid.cjs http://localhost:3000/
```
