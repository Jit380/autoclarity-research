# Design alternatives

Both concepts use the same fictional quote. The distinction is when the reader sees the detail and how easily they can return to the total.

| Criterion | Dashboard-first | Guided consultation |
|---|---|---|
| First view | Total, item table, glossary and comparison together | Total and one selected repair, followed by charges and questions |
| Ease and understanding | Familiar readers can scan directly. Novices must decide where to begin | Prompts suggest a sequence. Repeated screens may interrupt comparison |
| Navigation | Jump among labeled regions, preserve position | Back, Next and View summary must preserve entered values |
| Mobile | Two-column comparisons may force sideways scrolling. Stack matched items by service | One short section fits a narrow screen. Keep the total visible at each step |
| Accessibility | Table headers and region names matter. Long tab sequences may slow review | Update heading and keyboard focus at each transition. Announce progress in text |
| Cognitive load | Simultaneous information supports cross-checking but can obscure unfamiliar terms | Smaller sections reduce simultaneous demands but require remembering prior details |
| Feasibility | Simple static summary first. Matching unlike services across shops adds complexity | A small set of JavaScript states could support backtracking. Focus and error recovery require testing |
| Best verification | Time to find the total and detect a scope mismatch | Teach-back accuracy, quality of the next question and success returning to a prior step |

**Proposed decision, pending team approval.** Test a guided consultation with an always-available summary against the dashboard. The reason is the first-time owner's immediate need to interpret one line. If the dashboard performs as well on understanding and requires fewer steps, favor the dashboard.

### Paper concepts

| Dashboard sketch | Guided sketch |
|---|---|
| Header — Shop A · $164 | Header — Shop A · $164 · View summary |
| Service table — filter, labor, fee | Step 1 — What did the shop recommend? |
| Selected row — explanation and source | Step 2 — Which charges make up $164? |
| Compare with Shop B · Prepare questions | Step 3 — What would you ask? · Back |

These are layout proposals. [Compare them using the same test fixture](./testing.md).
