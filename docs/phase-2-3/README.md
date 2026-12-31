# Phase 2.3 · Tech Stack

[Phone](stack-390.png) · [Tablet](stack-768.png) · [Desktop](stack-1440.png)

The engineering group spans the section above the four stages. The flow reads down the page on phones and tablets, then left to right from 1024 px. Each stage keeps its output label and arrow inside its own card. The five groups contain all 44 original entries, with 18 px headings and 14 px labels at the default font size.

Run the following with Chrome and playwright-core available against a production server. An optional second argument supplies an existing directory for screenshots.

```sh
node docs/phase-2-3/check-stack.cjs http://localhost:3000
```

The check opens Tech Stack, verifies text size, overflow and card placement at 20 viewport widths, and switches back to Work to check that a canvas mounts again.
