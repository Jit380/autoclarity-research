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

The first Improve release used cost components without numeric ranges. Published references were reviewed December 7, 2026. Local rates, vehicle details, taxes, fees and related work vary. At this stage, partial education summaries remained on screen while saved records used the full itemized estimate schema.

## Regression and independent testing

The original Build A/B screenshots and Lighthouse measurements document that release. This revision adds browser checks for education mode, returning to entered charges, map selection, narrow-screen layout, automated accessibility and handoff to A and B. Run `npm test` and `npm run browser` from the [application repository](https://github.com/Jit380/autoclarity). The independent A/B test and team design decision remain open. A useful follow-up is an uncoached task using only a repair name to see whether the driver can prepare a specific question. [Independent test issue](https://github.com/Jit380/autoclarity/issues/1)

**Verified locally:** 20 unit tests and 13 browser scenarios passed. Automated checks passed for both estimate journeys, exact save and retrieval, recovery, both education paths, and the parts map at 320 px. Axe reported zero violations for the tested views after the map marker names were updated to include their visible numbers. The VitePress build passed.

## Product redesign

The first Improve release added a five-part map and an education mode. This iteration addresses a separate customer problem: a first-time driver may arrive with a warning light, a confusing recommendation, an estimate or simple curiosity. The home page now gives each starting point its own entry. The quoted estimate task and storage rules continue to apply to both A/B versions.

### Vehicle explorer

[Vehicle explorer](https://jit380.github.io/autoclarity/explore.html) uses original side and overhead SVG schematics, synchronized hotspots and a labeled system list. Selecting a system shows how it works, clues a technician might investigate, an example service, the scope of that work and a question to ask. The [symptom entry](https://jit380.github.io/autoclarity/explore.html?start=symptom#symptom-guide) begins with a choice such as a warning light, noise or vibration, then surfaces several relevant systems. These relationships are educational prompts and require professional evaluation.

Two views expose component positions with small assets and keyboard-operable buttons. They also avoid requiring drag gestures or WebGL. The vehicle photograph on the homepage is an original AI-generated illustration of an unbranded car. The explorer graphics and interface are custom SVG and CSS.

### Pricing decision

The earlier Improve iteration intentionally omitted numbers. In this revision, three repair-specific references have a dated published U.S. range. They cover **brake pad replacement, 12-volt battery replacement and engine air filter replacement**. The app shows the original publisher, source update date (September 3, 2026), and verification date (December 7, 2026), and explains that vehicle year, make, model, ZIP and shop affect pricing. Taxes, fees and related work are excluded from these published ranges. The quote calculator still uses customer-entered numbers. [Brake pads](https://repairpal.com/estimator/brake-pad-replacement-cost) · [Battery](https://repairpal.com/estimator/battery-replacement-cost) · [Engine air filter](https://repairpal.com/estimator/air-filter-replacement-cost)

The remaining systems describe possible parts, labor and diagnostic charges. The FTC guidance supports requests for a written breakdown and clarification about diagnostic fees. System examples draw on AAA’s maintenance and component references. The hypothesis that this layout improves driver understanding needs independent testing. [FTC repair guidance](https://consumer.ftc.gov/articles/0211-auto-repair-basics) · [AAA vehicle maintenance checklist](https://member.acg.aaa.com/content/dam/acg/pdfs/driving-safety/distance-learning/car-care-and-maintenance/Vehicle_Maintenance_Checklist.pdf)

### Interface and regression evidence

Desktop (1440 px) and mobile (390 px) Chromium screenshots were reviewed, including homepage, explorer, dashboard and guided review. The review led to a more contained phone hero and bringing the symptom choices forward for customers entering from that route. Keyboard and mobile browser checks covered viewpoint changes, system selection, source-linked price guidance, symptom-to-system navigation and handoff into either review. The local suite passed 20 unit tests and 13 browser scenarios. Independent student feedback and physical-device testing remain open.

![Desktop screenshot showing the selected brakes system and its related repair](./assets/explorer-desktop.webp)

![Phone screenshot showing the vehicle diagram, viewpoint switcher and system list](./assets/explorer-mobile.webp)

## From vehicle exploration to an estimate

A driver who selected a part or symptom used to have to find the matching repair again before reviewing their quote. The vehicle explorer now passes the selected system, repair example and optional symptom into Dashboard A or Guided B. A symptom by itself opens a suggested inspection discussion so the customer can review a quote without assuming a diagnosis. Systems without a catalog price show possible cost components and a question for the mechanic.

Both versions display the selected repair explanation, question choices and any available source-backed price guidance. The customer can record only the mechanic’s quoted total and save the question summary. Blank amounts show as **Unknown**. A confirmed zero charge shows as **$0.00**. Reconciliation still requires the full breakdown, and sourced ranges stay separate from the customer’s figures.

Navigation back to the explorer restores the selected context. A connected draft stays in the same browser tab when the user returns to the review or switches layouts. Saved summaries can be reopened in either layout, and earlier complete estimates remain readable. Amounts and selected questions stay in browser storage. Only catalog IDs and the current diagram viewpoint travel in the URL.

The proposed customer benefit is less re-entry and fewer forced assumptions about charges. Test it by starting with a brake symptom and a mechanic's total only, returning to the explorer, then reopening the saved summary. The existing `$164` complete-quote task remains the original A/B comparison. Independent customer testing remains open.
