# Test evidence
Static parsing checks ten routes, nine canonical, local references, IDs/ARIA targets, native grid controls, independent overlay, CSP, custom 404, six original SVGs and two deterministic build trees. Model suite verifies exact expected dimensions and 400 valid combinations, positive columns, all-gutter sum and feature bounds/clamp. Synthetic DOM imports the actual app, checks preset, dimensions, disabled options, clamped selection, independent guide toggle and reset. It is not visual layout verification. HTTP preview serves each generated file byte-identically. Real hosted Chrome checks 60 responsive route×width×motion cases and actual CSS grid tracks, measured proportional feature/column/gutter geometries, span clamp, guide independence, keyboard reset and touch, no storage/network/download/errors. Existing Chrome required. Local browser execution is not claimed; the exact initial source commit passed hosted Chrome, as recorded below.


## Initial verified deployment

Exact initial source commit: `6b7f1576a0d6f3b151d5cd8f0ab48a194b3a7cfb` (54 tracked files).

| Gate | Result |
|---|---|
| [Verify #52309925443](https://github.com/brajesh31-dev/baseline-grid-studio/actions/runs/52309925443) | Passed |
| [Pages #52309925490](https://github.com/brajesh31-dev/baseline-grid-studio/actions/runs/52309925490) | Passed, including genuine hosted Chrome |
| [CodeQL #52309925461](https://github.com/brajesh31-dev/baseline-grid-studio/actions/runs/52309925461) | Passed |
| Direct deployment | 21/21 checked resources byte-identical; separate custom unknown-route 404 check |

Separate actual live-browser observations on the deployed grid bench:

| Action | Observed state |
|---|---|
| Set width 800 px, columns 5, gutter 24 px, span 4 | Column 140.80 px; feature 635.20 px; total gutters 96 px; the visible feature occupied four columns |
| Reduce columns to 2 | Span clamped to 2; column 388 px; feature 800 px; total gutter 24 px |
| Hide guides | Numeric readouts unchanged and actual layout remained visible |
| Reset | Width 640 px; columns 3; gutter 16 px; span 2; column 202.67 px; feature 421.33 px; guides checked |

These are recorded observations tied to the exact initial source/deployment, not a claim that a subsequent documentation-only commit has already passed its own hosted gates.
