# Review 4 — Start with what you know

A driver may know that the brakes make noise or that the shop recommended a battery, but may have no written breakdown. The original four-field workflow could stop this driver before they understood enough to ask for a breakdown.

## Try the revised task

- [Dashboard](https://jit380.github.io/autoclarity/dashboard.html) and [Guided review](https://jit380.github.io/autoclarity/guided.html) both have an **I only know the repair name or symptom** option. The dashboard keeps its sections accessible as a workspace. Guided review retains its sequence.
- Select a repair or open **Start with a symptom or service clue**. Learn the purpose of the part and what a shop might itemize. Choose questions and review an education summary.
- [Open the car parts map](https://jit380.github.io/autoclarity/explore.html). Pick a marker or use the labeled selector. The map shows five areas, a related repair and cost components. Continue to a review with the chosen repair loaded.
- With a complete itemized quote, switch back to the estimate workflow. Blank amounts remain unknown, and an actual zero is still valid when explicitly entered. A reconciled estimate still supports save, refresh and retrieval.

## Evidence and implementation

| Observation or source | Decision | Verification |
|---|---|---|
| The original demo required parts, labor, fees and quoted total. The user identified that a first-time driver may have only a symptom or repair name. | Give both versions a shared education mode. The revised finish line for that mode is repair understanding and a list of questions to take to the shop. | Open the brake scenario without entering money, choose a question, reach the education summary, and switch back to confirm the original amount is retained. |
| FTC guidance describes the needed parts and expected labor in a written estimate. It also discusses possible diagnostic charges. | Describe what a quote may contain and prompt the customer to ask what is included. Leave reconciliation unavailable in education mode. [FTC Auto Repair Basics](https://consumer.ftc.gov/articles/0211-auto-repair-basics) | Confirm the app never calculates an incomplete comparison and does not overwrite a saved itemized estimate during education mode. |
| AAA describes the purpose of brake pads. RepairPal separates labor and parts for several repair categories and notes differences by vehicle and location. | Extend the catalog with brake pads, a 12-volt battery and the engine air filter. Keep the two existing choices. In the map show component descriptions and source links without quoting a numeric average. [AAA brake pads](https://www.aaa.com/autorepair/articles/how-much-to-replace-brake-pads) · [RepairPal battery](https://repairpal.com/estimator/battery-replacement-cost) · [RepairPal engine air filter](https://repairpal.com/estimator/air-filter-replacement-cost) · [RepairPal brakes](https://repairpal.com/estimator/brake-pad-replacement-cost) | Verify the diagram is navigable by keyboard and maps to the selected repair in each layout. |

The diagram is an original static SVG with native HTML buttons and a labeled selector. A rotating 3D model would add weight and interaction complexity without helping the driver find one of the five covered parts. Locations are schematic. Symptoms serve as examples to explore, and several issues can cause the same symptom.

No numeric averages or ranges are presented in the app. Published references were reviewed December 7, 2026. Local rates, vehicle details, taxes, fees and related work vary. Partial education summaries remain on screen, while the existing saved record still uses the full itemized estimate schema.

## Regression and independent testing

The original Build A/B screenshots and Lighthouse measurements document that release. This revision adds browser checks for education mode, returning to entered charges, map selection, narrow-screen layout, automated accessibility and handoff to A and B. Run `npm test` and `npm run browser` from the [application repository](https://github.com/Jit380/autoclarity). The independent A/B test and team design decision remain open. A useful follow-up is an uncoached task using only a repair name to see whether the driver can prepare a specific question. [Independent test issue](https://github.com/Jit380/autoclarity/issues/1)

**Verified locally:** 20 unit tests and 13 browser scenarios passed. Automated checks passed for both estimate journeys, exact save and retrieval, recovery, both education paths, and the parts map at 320 px. Axe reported zero violations for the tested views after the map marker names were updated to include their visible numbers. The VitePress build passed.
