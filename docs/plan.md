# Review 2 · AutoClarity plan

**Decision for the team:** Should a first-time car owner review one repair at a time, with the total always in reach? The official comparison uses the Dashboard-first and Guided consultation implementations. Teammates can bring ideas from their own designs into either version. Student and team approval is pending. Review deadline: **December 7, 2026, at 11:30 a.m. Eastern**.

## Customer and finish line

A first-time owner receives a confusing written estimate. Before calling the mechanic back, they want to explain the recommended work, account for the costs and ask an informed question. At the finish they can reopen a readable summary that contains the shop’s repair label, its plain-language meaning, itemized charges, the total and their chosen questions.

Use the same fictional Shop A estimate for both sketches: cabin air filter replacement, $48 parts, $108 labor, $8 fee, **$164 total**. A useful question is “How did you calculate the $108 labor charge?” The mechanic assesses necessity and vehicle safety. The task ends when the customer refreshes and retrieves the exact saved repair, amounts and questions.

| What the sources show | What we still assume | Consequence for this plan |
|---|---|---|
| AAA links a dictionary. RepairPal offers vehicle- and location-specific price ranges. | A driver benefits from seeing a definition beside their own quote. | Keep the shop's label beside a short explanation. Show only the demo amounts the driver enters. |
| Tekmetric describes shops sending inspection findings and estimates. | Someone receiving a quote wants help preparing their response. | End with a question the driver can explain in their own words. |
| FTC guidance describes the condition, parts and anticipated labor on a written estimate. | A novice will accurately copy those fields and find the effort worthwhile. | Include a fee field for our fictional $8 exercise charge and reconcile the sum against the printed fixture. The FTC guidance supports parts and labor and gives no basis for that fictional amount. Compare manual entry with a simple question checklist if entry causes repeated errors. |

The experienced-owner persona prioritizes comparing two offers. The first-time owner gives us a smaller first task with an observable outcome: explaining one repair before calling the shop. This audience is a proposed choice based on task fit. [Competitive analysis](./competition.md) · [Customer personas](./personas.md) · [Original sources and dates](./sources.md)

## Two routes to the same summary

### A · Dashboard wireframe

| Estimate workspace | Summary panel |
|---|---|
| Choose repair ▾ · Read explanation | Shop A · quoted total $164 |
| Parts [48.00] · Labor [108.00] · Fee [8.00] | Entered total $164 · Matches quote |
| Choose questions □ Labor basis □ Warranty | Selected question · Edit |
| Review summary | Save demo · Open saved estimate |

![Dashboard customer journey with correction path](./assets/dashboard-journey.svg)

**Journey:** Start → select repair → jump among charges and questions → review summary → save → reopen. If the sum differs, follow **Edit costs** directly to the field, then return to review.

### B · Guided wireframe

| Screen | Main content | Controls |
|---|---|---|
| 1 · Repair | Choose repair and read what the shop proposes | Next · View summary |
| 2 · Charges | Parts, labor and fee beside quoted total | Back · Next · View summary |
| 3 · Questions | Choose at least one question to take to the mechanic | Back · Review |
| 4 · Summary | Repair, meaning, charges, total and questions | Edit section · Save demo · Open saved estimate |

![Guided customer journey with correction path](./assets/guided-journey.svg)

**Journey:** Start → explain repair → enter charges → select questions → review → save → reopen. A mismatch returns the reader to Charges. Back and Edit retain earlier entries. An incomplete summary shows which sections still need attention.

| Consideration | Dashboard | Guided |
|---|---|---|
| Navigation and usability | Direct jumps make corrections quick. The reader must choose where to begin. | A clear next step helps orientation. Revisiting a figure costs another step. |
| Understanding | All charges stay in context. Several new terms compete for attention. | One concept per view supports explaining it back. A persistent total and summary link reduce reliance on memory. |
| Accessibility | Native controls, section headings and skip links shorten a long tab sequence. | Move focus to the new heading, announce the step and link errors to fields. |
| Phone | Stack the panel below the form and offer a summary jump. Avoid side-by-side amounts that require scrolling. | A single column fits short tasks. Keep navigation visible when the on-screen keyboard opens. |
| Tools and complexity | HTML form, CSS Grid, shared JavaScript calculations and storage. Keep the summary synchronized while editing. | Same form controls and data, plus step state, Back behavior, validation and focus restoration. |

**Recommendation awaiting approval:** Try B first because the customer’s immediate question concerns one unfamiliar line. Favor A if comprehension is as good and participants can finish with fewer corrections. Approval of the document and the choice of customer interface should be recorded separately. [Design decision issue](https://github.com/Jit380/autoclarity-research/issues/4)

## Five user stories

Every story uses the first-time owner as the customer. The walkthroughs below are planned acceptance checks.

| Story and reason | Preconditions | Customer steps | Expected result and measurable check |
|---|---|---|---|
| **1. Understand a repair** so I can explain what the mechanic proposes. | Start with the fictional quote and a loaded, reviewed repair list. | Select cabin air filter replacement, read the explanation, then restate the action. | Original label and sourced explanation appear together. The reader identifies both component and replacement action. With no selection, continuing identifies the missing field. If data fails to load, show an error and retry option. |
| **2. Calculate charges** so I can account for the quote. | Repair selected. Fixture gives a $164 quoted total. | Enter 48, 108 and 8. Change the fee to 0, review the difference, then restore 8. Try a blank, negative value or 1.999. | The sum reads $164.00, then $156.00 with an $8.00 shortfall. Restoring the fee reconciles it. Reject invalid amounts, identify the affected field and block saving until corrected. Zero is a valid explicit amount. |
| **3. Prepare a question** so I can clarify an unknown with the mechanic. | Repair selected and relevant reviewed questions available. | Select the labor-basis question, open the summary, go back and deselect it. | Exactly the chosen question appears once. Removing it also removes it from the summary. With none chosen, identify the requirement and return focus to the question group on attempted completion. |
| **4. Review and save** so I can take an accurate summary into the conversation. | Valid, reconciled amounts and at least one question. | Review each amount, explanation and question. Edit labor, return, correct it to 108, then choose Save demo. | Summary shows all three charges, $164.00 and the selected question. One saved record replaces the prior demo only on explicit save. If storage is unavailable, retain the on-screen summary and report that saving failed. |
| **5. Retrieve after refresh** so I can continue the conversation later. | Story 4 saved on this browser and site. | Refresh, open Saved estimate, check the summary, clear it, then refresh again. | Same repair, costs and questions after the first refresh. After clearing, show the empty state. A corrupt or unsupported record offers Clear and Start again without crashing or presenting stale figures. |

## Pages, tools and data

**Clickable site proposal:** Start offers New demo and Saved estimate. New demo opens either the dashboard or the guided steps; both lead to the same Review summary. Saved estimate opens that summary in read mode with Clear and Start again. A Home link is available from each view. Browser refresh at entry must make Saved estimate easy to find. Use a separate static HTML entry for each view in the application repository so direct URLs work after refresh.

**Build boundary:** Plan one repair per estimate, two reviewed repair choices (cabin air filter and wiper blade replacement), three charge fields and one saved fictional estimate. Defer multi-shop matching, document scanning, uploads, live pricing, generative diagnosis and accounts or backend services. The demo offers education and arithmetic. It takes no payments or repair authorizations and makes no medical, mechanical-necessity or safe-to-drive determination.

| Layer | Proposed responsibility |
|---|---|
| HTML and CSS | Semantic form labels, currency fields, question checkboxes, readable summary and responsive layout. |
| JavaScript | Keep in-progress input in memory, validate decimal strings, convert to integer cents, sum charges, compare against quoted total, update the view and manage explicit save/load/clear. |
| Reviewed JSON | Stable repair ID, shop label, short explanation, original source URL, review date, reviewer and allowed question IDs with wording. Check each definition against the source before release. Hold unverified entries out of the selector. |
| Hosting | Static HTML, CSS, JS and JSON live in [autoclarity](https://github.com/Jit380/autoclarity) and deploy to the [application site](https://jit380.github.io/autoclarity/). [autoclarity-research](https://github.com/Jit380/autoclarity-research) publishes this academic record with VitePress. |

React or Vue could share form and summary components across many routes, but would add a build dependency and framework state management to the customer demo. Two layouts using one small data model can share the same plain JavaScript validation and rendering rules. Reconsider a framework if the number of editable repairs or simultaneous views grows.

### Save, retrieve and clear

Proposed key: `autoclarity.demoEstimate.v1`. Schema example for the test fixture:

```json
{
  "schemaVersion": 1,
  "repairId": "cabin-air-filter-replacement",
  "partsCents": 4800,
  "laborCents": 10800,
  "feeCents": 800,
  "quotedTotalCents": 16400,
  "questionIds": ["labor-basis"]
}
```

Save only these fields at the customer’s request. Compute the displayed total from integer cents every time. Read explanations and questions from the reviewed catalog. On load, check the key, parse JSON and validate the version, fields, nonnegative safe integers, safe sum, matching total, current repair ID and unique allowed question IDs. Missing key means no saved estimate. Invalid, obsolete or unreadable data gets a recovery message and a fresh-start option. Clear removes only this key and updates the UI; report storage failures truthfully. Use predefined choices and fictional charges. Exclude names, addresses, VINs, payment data and private documents. Browser storage is local to the browser and origin and may be shared by people using the same profile.

## Responsibilities and independent review

Teammates can explore individual designs. The official Version A dashboard and Version B guided consultation use the same fixture, catalog, calculation, storage and finish line. Each teammate records their actual work and a different reviewer in the [contribution record](./team.md). Verified plan review: Mayumi Zurita (@mayumizurita) independently opened the FTC source and challenged the comparison and question assumptions. [Research issue #11](https://github.com/Jit380/autoclarity-research/issues/11)

Invite a student outside the group who has never seen the Plan or fictional estimate to attempt both versions without coaching. Clear demo data between attempts and alternate starting order across additional participants. Judge accurate, unaided completion and teach-back first. Use time and correction errors to compare successful attempts. Keep teammate walkthroughs separate from outside-student results. [Independent A/B issue](https://github.com/Jit380/autoclarity/issues/1)

## AI planning decision log

Read each row as a separate decision. The proposed revisions below await student review before product code is requested.

| AI suggestion | Supporting research | Alternative and limitation | Proposed student decision and reasoning | How to verify |
|---|---|---|---|---|
| Start with a guided review | [Personas](./personas.md) identify unfamiliar terminology | Dashboard provides faster access; preference is hypothetical | Test guided plus summary to preserve context | Compare time, errors and teach-back on both designs |
| Add a price judgment | [Competitive analysis](./competition.md) describes RepairPal’s pricing inputs | A customer-entered total lacks benchmark data | Replace judgment with arithmetic reconciliation | Remove the $8 fee and check the exact discrepancy |
| Generate explanations on demand | [AI log](./ai.md) documents existing glossary resources | Reviewed JSON has narrower coverage; generated scope can drift | Use a small catalog with sources and reviewed question wording | Reviewer checks each entry and an unknown ID |
| Save the entire form | [Testing fixture](./testing.md) needs only repair, charges and questions | A document or account adds private data; browser storage can fail | Save one explicit, minimal fictional record | Inspect stored keys and test refresh, clear, corruption and blocked storage |

## Testing and privacy plan

- **Keyboard:** From Start, use Tab and Shift+Tab through every control in visual order. Use Enter for navigation and Save, and Space to toggle a question. Trigger a field error, correct it, go Back, save, refresh, reopen and clear. Pass when the task completes without a mouse, focus stays visible and logical, and no focus trap or lost value occurs.
- **Phone:** Run both flows at 375 px portrait and on an available phone. Record viewport and browser. Open navigation, enter amounts with the keyboard displayed, correct an error, read all charges, save and reopen. Pass when labels and amounts are readable, controls are reachable and no page or form requires horizontal scrolling.
- **Privacy and recovery:** Inspect the localStorage record against the allowlist. Try blocked storage, malformed JSON, an unknown version and an obsolete repair. Confirm clear affects only the demo key, and refresh after clear shows no saved record.
- **One measurement — customer task completion time:** Start a stopwatch when the participant sees the quote and task. Stop when they reopen the saved summary after refresh. Alternate A/B order across participants and use equivalent fictional amounts on the second trial to reduce recall. Record elapsed seconds, assistance, errors and success. Success requires the correct total, a plain-language repair explanation, an appropriate question and successful retrieval. Record unsuccessful attempts separately. Compare times among successful unaided attempts alongside failure counts.

| Tester | Outside team? | Saw Plan / fixture before? | Version / order | Seconds | Accurate? | Errors / help | Teach-back | Saved / retrieved? | Preference and reason |
|---|---|---|---|---:|---|---|---|---|---|
| | | | A | | | | | | |
| | | | B | | | | | | |

## Peer review and release

A teammate should use [issue #4](https://github.com/Jit380/autoclarity-research/issues/4) to explain the customer task in their own words, compare A and B, open one original source, challenge an assumption and propose an improvement. [Issue #7](https://github.com/Jit380/autoclarity-research/issues/7) tracks the earlier research challenge. Mayumi Zurita completed the initial review in [issue #11](https://github.com/Jit380/autoclarity-research/issues/11). Team selection and the reviewer retest are pending.

For each response, record the feedback, choose **fix / investigate / save for later / decline**, give the reason, link the issue-bearing commit or PR, ask the original reviewer to retry, then record the verified resolution. Keep unresolved issues open. If a reviewer is unavailable before the deadline or the required review scope is unclear, document the attempt and contact Professor Williams for guidance.

The planning PR is the review copy. After student/team approval, merge the reviewed documentation, let the existing main-branch Pages workflow finish and verify the direct Plan URL and navigation. Record the run and verified URL in [publication issue #9](https://github.com/Jit380/autoclarity-research/issues/9).

## Rubric and presentation

| Category | Evidence ready for review | Remaining evidence |
|---|---|---|
| Complete · 25 | Two routes, shared finish line, five stories, storage contract and a common test for each design | Record individual versions, compare them and verify publication after approval |
| Thoughtful · 25 | Decisions trace to original research and specify when the alternative would win | Students explain their final choice and tradeoff |
| Checked · 25 | Invalid-input cases, privacy checks and timed protocol specified | Genuine peer response, linked disposition and reviewer verification |
| Understood · 25 | Walkthrough below ties the fixture to the decisions | Each teammate explains their own work; peer restates the task |

**Two-minute presentation:** Show the $164 estimate and ask what the driver needs before phoning the shop. Trace that same quote through the dashboard and the guided screens. Show the $8 difference when the fee is missing. Explain why the team proposes a reviewed glossary and a small local save record. Finish with the timed refresh-and-reopen test and the assumption the reviewer challenged, once received.

**Canvas summary:** AutoClarity’s Review 2 plan compares a dashboard and a guided walkthrough for a first-time owner reviewing one fictional estimate. Both routes produce a repair explanation, itemized total and questions for a mechanic, then save and reopen that summary. Five user stories specify normal and error cases. Teammates can explore individual designs. The official comparison evaluates Dashboard-first and Guided consultation using the same customer task, keyboard, phone, privacy and timed checks. Peer feedback, design selection and publication verification are pending.
