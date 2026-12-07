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

## Repair price intelligence

The earlier review reconciled charges the customer already understood. A customer with only a repair name and a total still needed a way to judge what to ask about. Dashboard A now shows a price comparison beside the repair explanation. Guided B presents that same comparison after repair selection. In both, the itemized calculator is optional, and totals and decision notes can be saved.

### Source and comparison rules

The shared catalog has 18 common services, including 16 with RepairPal's published U.S. ranges, updated September 3 and checked December 7, 2026. The original source, repair scope, geography and exclusions are recorded on each priced entry. Tire and wiper replacement have guidance on scope and cost components without a numeric range. The national range never changes with the year, make and model fields. Those fields describe the customer's vehicle and help organize a comparison, while the external estimator can account for vehicle and location. Anchoring on a range that excludes taxes, fees or related repairs remains a risk to test. [RepairPal estimator](https://repairpal.com/estimator)

The spectrum shows the published band and the mechanic's total. The stated difference is measured from the nearest edge in integer cents. A difference can reflect labor rates, omitted work, quantities, parts, diagnostics or fees. It is a reason to ask for the scope in writing. The quote table compares up to two entered quotes and identifies the lower one only after the customer confirms comparable work, quantities, taxes and fees. Parts and warranty are visible so customers can weigh those terms separately.

The alternatives guide covers independent shops and dealerships, OEM and aftermarket parts, remanufactured options, repair versus replacement, and second opinions. The ZIP link opens an external map search after validation and never persists the ZIP. Consumer questions address unclear fees, inspection evidence, unclear parts or warranty, additional-work approval and pressure. [FTC Auto Repair Basics](https://consumer.ftc.gov/articles/0211-auto-repair-basics) · [AAA shop locator](https://www.aaa.com/autorepair/)

Unlike a pricing lookup that ends with a range, this experience brings the range, the customer's quotes, repair scope, questions and next steps together. The app stores the customer's vehicle selection, quotes and questions in the browser. It can reopen earlier saved estimates. It has no live shop prices or listings.

### What remains to verify with students

| Criterion | Evidence and pending validation |
|---|---|
| Complete | A and B share catalog, benchmark, quote comparison and decision summary. The original full estimate remains in the advanced workflow. |
| Thoughtful | A published range has limited scope. Test whether customers recognize those limits before interpreting a difference. |
| Checked | Automated checks cover boundaries, comparable-scope confirmation, keyboard, narrow viewports and save/reload. Independent testing and Mayumi's retest remain open. |
| Understood | Demonstrate a brake pad quote above the benchmark, compare a second quote for the same axle, and explain why a cheaper price can carry different warranty terms. Students should explain their own contributions. |

Use the independent A/B issue for the same customer task in both layouts, and keep the existing peer record open until the reviewer reports results. [Independent test](https://github.com/Jit380/autoclarity/issues/1) · [Peer feedback and retest](https://github.com/Jit380/autoclarity-research/issues/11)

## Final interface refinement

The explorer keeps the vehicle diagram prominent. Each selected system shows a short explanation and related services with published prices where available. Inspection clues, mechanic questions and full service details open on demand.

Dashboard A and Guided B start the pricing step with the national reference range, quote total and spectrum. Vehicle details, source scope, repair alternatives and the itemized calculator are expandable. Short labels keep the path from vehicle to repair, cost and options readable. The original fictional $164 quote is available in a disclosure for the A/B task.

Charcoal and soft off-white are the base. Electric blue marks the hero and active controls, lighter blue keeps small interactive text readable, and comparison results use muted green or amber alongside written status. Chromium screenshots at 1440 and 390 pixels were reviewed for the homepage, explorer and quote screen. Automated checks cover mobile layout, keyboard, accessible disclosures and quote and save workflows. The independent A/B test and Mayumi’s retest remain open. [A/B test](https://github.com/Jit380/autoclarity/issues/1) · [Peer retest](https://github.com/Jit380/autoclarity-research/issues/11)

## Dashboard repair selection

The rendered [RepairPal service selector](https://repairpal.com/estimator/repair-services?zipCode=07103&baseVehicleId=7518) informed the order of AutoClarity's controls: a progress indicator, search and categories before the comparison. AutoClarity shows compact service rows with national reference ranges. The dashboard starts in the relevant category after a vehicle-explorer handoff and highlights the selected repair. Typing searches all categories.

Selecting a service opens a separate comparison view with the range, quoted total and price spectrum first. The repair explanation, source limits, competing quotes, consumer questions and itemized calculator remain available on demand. Guided B continues to use the shared data, validation and saved estimates. Browser checks cover category handoff, keyboard selection, quote retention and the earlier A/B tasks. I inspected the repair list and comparison at 390 and 1440 pixels. Independent student review remains open.

## Saved estimate local comparison

[Saved Estimate](https://jit380.github.io/autoclarity/saved.html) uses the saved repair, vehicle details when available, and original quote total. A five-digit ZIP enables repair-specific and independent-mechanic map searches. RepairPal and AAA offer separate localized estimators where drivers enter vehicle and ZIP details. AutoClarity does not retrieve live shop availability or prices. [RepairPal](https://repairpal.com/estimator) · [AAA](https://www.aaa.com/autorepair/estimate)

Enter up to two actual local quotes to see where each falls relative to any published **national** range. Potential savings appear after the customer confirms that work, parts, quantities, taxes and fees match the saved quote. A missing saved total prevents the savings calculation. ZIP and new comparison entries are temporary. This step leaves the original saved estimate and the A/B tasks intact.
