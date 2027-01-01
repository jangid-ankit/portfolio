# Homepage boundaries and Web Vitals

The homepage renders Work, project cards and Tech Stack as Server Components. Tabs takes both as slots, owns selection and motion state, and passes motion through context to the model previews. The portrait switcher and WebGL renderer remain interactive. The Next build estimated 111 KB of first-load homepage JS versus 113 KB at `7100230`. Both slots contribute to the server payload, so the JS estimate alone does not establish a page speed improvement.

## Repeatable lab check

Install the project dependencies and make Chrome and playwright-core available as in [the benchmark guide](../phase-1-8/README.md#repeating-the-measurement). Run:

```sh
NODE_PATH="$tools_dir/node_modules" node docs/phase-8/measure.cjs https://www.jangidankit.com
```

The script loads the local web-vitals library in fresh Chrome contexts. It measures a tab switch on the homepage and a heading click on the crash guard article. Phone is 390 × 844 with touch and DPR 3. Desktop is 1440 × 900 at DPR 1. Neither uses network or CPU throttling. The metrics describe these short interactions only. They do not measure complete 3D readiness or represent real-user percentiles.

One production baseline sample per page on 2027-01-01, before this branch (`7100230`). Times are milliseconds except unitless CLS.

| Device | Page | TTFB | FCP | LCP | INP | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Desktop | Home | 146 | 440 | 612 | 32 | 0 |
| Desktop | Article | 135 | 492 | 824 | 16 | 0 |
| Emulated phone | Home | 159 | 308 | 308 | 40 | 0 |
| Emulated phone | Article | 133 | 532 | 864 | 16 | 0 |

## Field measurements

Speed Insights is opt-in. Enable it for the Vercel project, set `NEXT_PUBLIC_SPEED_INSIGHTS=1` in the target environment before building and redeploy. Leave it unset to omit reporting. Review p75 by route and device in Vercel once enough production visits have accumulated. Avoid treating lab interactions as field INP.

## Hosted comparison

[Three paired rounds](hosted.csv) on 2027-01-01 compared production `7100230` with Vercel preview `23996a3`. Each round ran production followed by preview in separate Chrome contexts. The table shows medians in milliseconds except for CLS. These runs precede the loading placeholder adjustment.

| Page | Device | Production LCP | Preview LCP | Production INP | Preview INP | Production CLS | Preview CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | Desktop | 304 | 724 | 40 | 32 | 0 | 0 |
| Home | Phone | 240 | 820 | 32 | 40 | 0 | 0 |
| Crash guard | Desktop | 980 | 488 | 16 | 16 | 0 | 0.097 |
| Crash guard | Phone | 1052 | 708 | 16 | 16 | 0 | 0 |

Preview LCP was lower for the article and higher for the homepage. The protected preview included Vercel tooling and had higher median TTFB in all four comparisons. A separate mobile trace identified the portrait as the homepage LCP element on both sites. Avoid attributing the difference solely to code. Repeat on the same host after release.

The desktop article shift came from the two footers appearing beneath the short Suspense fallback and moving offscreen once the body arrived. The follow-up reserves a viewport of loading space. With a delayed local body and a 900 px viewport, both footers stayed below 1180 px while loading.

The hosted checks also covered all four articles, 34 optimized images, five direct animations, lazy video embedding, motion preferences, keyboard navigation, grid widths, fallback previews and social metadata.
