# Review 3 — Build A/B

A first-time car owner should be able to understand the repair, reconcile the charges, select relevant mechanic questions, save the summary, refresh the website and retrieve the exact saved information.

| Version | Path to the same outcome |
|---|---|
| A · Dashboard-first | Read the repair explanation above the editable charges. Move directly between repair, charges, questions and the summary. [Open dashboard](https://jit380.github.io/autoclarity/dashboard.html) |
| B · Guided consultation | Choose the repair, review costs, select questions and review the summary one step at a time. Back and Edit preserve entries. [Open guided review](https://jit380.github.io/autoclarity/guided.html) |

[Application homepage](https://jit380.github.io/autoclarity/) · [Implementation repository and setup](https://github.com/Jit380/autoclarity) · [Implementation PR #2](https://github.com/Jit380/autoclarity/pull/2) · [Plan](./plan.md)

## Actual application screenshots

Screenshots show the implemented app with the fictional cabin filter selected, captured in automated Chromium at 1280 × 900 against the locally served application.

![Dashboard with a repair explanation at the top and fictional quote at right](./assets/dashboard-live-build.webp)

![Guided review showing the fictional quote and the first repair explanation step](./assets/guided-live-build.webp)

## From evidence to features

| Observation and original source | Assumption and design | Implementation and verification |
|---|---|---|
| [AAA](https://www.aaa.com/autorepair/) publishes repair education. | Short definitions may help teach-back. | Shared reviewed catalog covers the cabin air filter and wiper blades, with a source on each explanation. Browser checks verify both selections render. |
| [FTC](https://consumer.ftc.gov/articles/0211-auto-repair-basics) describes parts and anticipated labor and encourages discussion of pricing and approval. | Transparent arithmetic and question prompts can prepare a conversation. | Both forms compare the quoted total with integer cents. Questions include approval for added work and diagnostic charges if service is done elsewhere. The $8 fee is fictional data for the exercise. |
| [Tekmetric](https://www.tekmetric.com/feature/digital-vehicle-inspection) shows shop-led inspection communication. [RepairPal](https://repairpal.com/estimator) estimates using vehicle and location inputs. | Reviewing a quote may be useful to the driver. A typed total has too little context for a fair-price judgment. | Both versions focus on the driver’s explanation, entered charges and questions. The implementation verifies arithmetic and leaves assessments to the shop. |

HTML and CSS present two flows. Both call the same JavaScript currency parser, total and validation functions. The draft survives Back and Edit because controls retain their state. Explicit Save stores only the schema version, a catalog repair ID, four integer-cent amounts and selected question IDs under `autoclarity.demoEstimate.v1`. On refresh, Saved estimate validates the record and recalculates the sum. Clear removes just that key. Catalog source files and methodology are linked in the app. To run locally, clone the implementation repository and run `python3 -m http.server 8214` in its root. Open `http://localhost:8214/`.

## Engineering verification

Checked against application commit [e93a0e6](https://github.com/Jit380/autoclarity/commit/e93a0e6b51f1167c4af943f3738d9624c527edf4).

| Check | Actual result |
|---|---|
| `npm test` | 20 unit tests passed. Currency parsing, integer arithmetic, storage schema and question eligibility. |
| `npm run browser` | 11 Chromium scenarios passed at `http://127.0.0.1:8214/`. Both flows save $48 + $108 + $8 = $164, flag the $8 shortfall when the fee is zero, then reconcile again. |
| Refresh and version switch | Opened Saved estimate from the other version and matched the exact saved repair, all amounts and all three selected questions. Cleared, refreshed and verified empty state. |
| Error and accessibility | Automated checks exercised missing selections, invalid decimals, corrupt and obsolete records, blocked storage and catalog retry. Both complete keyboard journeys passed with Tab, Shift+Tab, Enter and Space. Axe found zero violations on the tested initial views. |
| Responsive | No horizontal overflow at 320, 375, 768 and 1280 pixels on either initial view. Browser emulation used. Physical phone testing awaits a student. |
| Lighthouse 13.7.0 | Local mobile-profile tests against `http://127.0.0.1:8214/dashboard.html` and `guided.html`. Dashboard 97 performance / 100 accessibility. Guided 100 / 100. |

## Peer feedback and decision

Mayumi Zurita (@mayumizurita) opened the FTC source, flagged two missing questions and distinguished the fictional fee from the original guidance. Both prompts are now in the shared catalog and survive reload. The Plan and tests label the fee as fictional. Her dashboard feedback led to a more prominent repair explanation. Her concerns about the timing study led to recording participant familiarity and requiring an outside student. The design tradeoff remains an investigation. Retest and resolution stay open in [research issue #11](https://github.com/Jit380/autoclarity-research/issues/11).

**Provisional launch recommendation:** Guided for first-time owners, because it isolates the unfamiliar repair before asking for numbers. The dashboard gives a shorter path to correcting a fee and may suit this one-line estimate better. Engineering checks establish shared functionality and cannot establish which layout improves customer understanding. The choice between these two AutoClarity interfaces still awaits unaided completion and teach-back evidence. The group separately [chose AutoClarity as its shared product](https://github.com/Jit380/autoclarity-research/issues/20). [Independent test issue](https://github.com/Jit380/autoclarity/issues/1)

| Tester / handle | Outside team? | Saw Plan / fixture before? | Device / browser / commit | Version / order | Seconds | Accurate? | Navigation errors | Repair teach-back | Save and retrieve? | Preferred version / reason |
|---|---|---|---|---|---:|---|---|---|---|---|
| | | | | A | | | | | | |
| | | | | B | | | | | | |

## Contributions and AI quality control

Jit380 chose the project direction and requested independent design exploration before team selection. Mayumi completed the documented Plan review. AI assisted implementation, original-source verification, documentation and automated checks. Team member roles and actual individual build and cross-check evidence await confirmation. [Contribution record](./team.md)

| AI suggestion | Decision and check |
|---|---|
| Evaluate whether the charge is fair | Use a cent-based comparison with the entered quote. Verify the $8 mismatch and restoration. |
| Generate repair explanations | Use reviewed AAA explanations and FTC-based questions. Check the catalog and test both repair IDs. |
| Store the whole workspace | Save the seven approved fields. Validate reload, unsupported schema and clear. |
| Treat guided as the winner | Keep both versions and record a provisional choice. Ask an outside student to teach back, finish and retrieve before the team decides. |

## Presentation and portfolio

Open the $164 fixture, explain the first-time owner’s task, then demonstrate both routes with the same numbers. Remove the $8 fee to show how validation distinguishes a mismatch from a pricing claim. Pick a question, save, refresh and open Saved estimate from the other version. Show the application commit, source check and reviewer issue. Explain that the parser converts decimal strings into cents, JavaScript keeps entered values while guided panels change, and explicit save writes only catalog IDs and amounts.

**Portfolio case study draft.** AutoClarity explores how first-time drivers interpret repair quotes. Competitive research informed two interfaces on one shared calculation and persistence model. FTC source review led to two new questions and a clearer distinction between guidance and fictional data. Technical tests covered reconciliation, recovery and cross-version retrieval. Outside-student evidence is pending. The [group’s shared-product selection](https://github.com/Jit380/autoclarity-research/issues/20) is recorded separately.

| Rubric | Readiness |
|---|---|
| Complete | Both customer flows, technical evidence and submission record are prepared. Verify public deployment and complete team evidence. |
| Thoughtful | Design and data decisions link to original sources. The team's final launch reasoning awaits independent results. |
| Checked | Unit, browser, accessibility and performance checks recorded. Outside-student testing and Mayumi’s retest are open. |
| Understood | Demo walkthrough and JavaScript explanation prepared. Each member should show their own contribution and cross-check. |

**Canvas summary.** AutoClarity compares a dashboard and guided consultation for the same fictional repair estimate. Both versions help a first-time owner explain the repair, reconcile costs, choose questions and retrieve a saved summary after refresh. The Build record includes the links, actual screenshots, test evidence and changes prompted by peer review. Independent A/B testing and the team launch decision are pending.

[Review 4 — Start with what you know](./improve.md) documents the newer education path and car parts map.

[The connected estimate review](./improve.md#from-vehicle-exploration-to-an-estimate) adds a path from the explorer into both published versions and supports saving a total with unknown line items. This revision extends the built demo's original complete-quote task.

[Repair price intelligence](./improve.md#repair-price-intelligence) documents the later Improve revision. Dashboard A and Guided B now share a quote-total-first benchmark and a comparable quotes table. The original itemized task remains available through the advanced calculator.
