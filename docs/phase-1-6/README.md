# Phase 1.6 · Fonts and images

The [root layout](../../app/layout.tsx) previously preloaded two Geist fonts. The site already rendered in Arial, Helvetica or the system sans-serif fallback. Removing the unused variables saved two requests and 52,996 bytes on every tested homepage load.

The [profile](../../components/Universes.tsx) occupies a 224 × 224 CSS pixel square. [Next configuration](../../next.config.ts) uses Sharp during development startup and production builds to prepare the [eight photos](../../lib/portraits.ts) for static delivery. It caps the variants at 224 and 448 pixels, skips upscaling and copies small WebPs directly. The original files stay in place. The browser gets both density choices in the preload and downloads just one. The other seven photos load only on demand.

## Cold loads

Medians from [six runs](runs.csv) compared with [Phase 1.5](../phase-1-5/README.md) at `3a2fda2`. Chrome transfer sizes include HTTP headers. The profile image was the largest contentful paint (LCP) element in all runs.

| Metric | Desktop before | Desktop now | Phone before | Phone now |
| --- | ---: | ---: | ---: | ---: |
| Portrait and fonts | 85.3 KB | 7.6 KB | 85.3 KB | 11.8 KB |
| Total transferred | 6.05 MB | 5.97 MB | 3.80 MB | 3.73 MB |
| Requests | 34 | 32 | 23 | 21 |
| LCP | 36 ms | 32 ms | 292 ms | 228 ms |
| Layout shift | 0 | 0 | 0 | 0 |
| All visible models drawing | 570 ms | 539 ms | 3,812 ms | 3,791 ms |

The [baseline conditions](../baseline/README.md) use local production builds and a throttled, emulated phone. The build used a sample article in a temporary checkout because live Notion credentials were unavailable. The phone LCP improvement was 64 ms in these runs. The sample is too small to predict field timings. First-load JavaScript remained 110 kB.

## Verification

- Compare layout and computed font families at 320, 390, 768 and 1440 CSS pixels. Positions and dimensions matched for the heading, intro paragraph, portrait, caption and first project title.
- Check Network on a cold load at 1×, 2× and 3× density. Each requested one portrait, zero alternate photos and zero fonts. Switch photos fourteen times per width using Enter, Space and pointer clicks. All seven options appeared before the first repeat, with no consecutive duplicates.
- Test article scrolling with a 14-image fixture. Chrome requested four images initially, with no image preloads, and loaded the last image on scrolling to the bottom. [Notion images](../../components/RenderNotion.jsx) still use the original URLs.
- Rerun the [thumbnail checks](../phase-1-5/check-thumbnails.cjs). The normal case and all four failure cases passed.
