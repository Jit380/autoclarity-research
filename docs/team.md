# Team contributions

Our two-person group selected Jit Patel’s AutoClarity as the final shared product. The [group selection issue](https://github.com/Jit380/autoclarity-research/issues/20) records the decision and tracks the teammate’s confirmation, site links, side-by-side comparison and reasons for the choice. The dashboard and guided consultation are AutoClarity’s internal A/B variants.

| Member | Original website | Research and design decisions | Contributions to the selected app |
| --- | --- | --- | --- |
| Jit Patel ([@Jit380](https://github.com/Jit380)) | [AutoClarity](https://jit380.github.io/autoclarity/) · [Application repository](https://github.com/Jit380/autoclarity) | Defined the customer problem and product direction, and reviewed AI-assisted output against sources and expected behavior. [Build record](./build.md#contributions-and-ai-quality-control). Checked the FTC source and documented the question and fictional-fee decisions in the [peer response](https://github.com/Jit380/autoclarity-research/issues/11#issuecomment-7477983363). | Shaped and built the app with AI assistance. [Vehicle explorer PR #4](https://github.com/Jit380/autoclarity/pull/4) · [Sourced pricing and quote comparison PR #6](https://github.com/Jit380/autoclarity/pull/6). Completed saved-quote comparison and dashboard ZIP discovery. [Saved Estimate PR #9](https://github.com/Jit380/autoclarity/pull/9) · [Dashboard PR #10](https://github.com/Jit380/autoclarity/pull/10) · [Implementation commit](https://github.com/Jit380/autoclarity/commit/81e7361f1288158ca4680f99bfb8bf0e6ff209af). |
| Mayumi Zurita ([@mayumizurita](https://github.com/mayumizurita)) | Original site and repository pending. | Checked the FTC guidance, all seven source links and four RepairPal ranges. Compared the brake-pad benchmark with AAA. [Plan review #11](https://github.com/Jit380/autoclarity-research/issues/11) · [Source and pricing check #2](https://github.com/Jit380/autoclarity-research/issues/2#issuecomment-7573997697) | Tested Dashboard and Guided on a phone viewport and reviewed the live vehicle explorer, price comparison, ZIP flow and saved estimates. [A/B walkthrough #4](https://github.com/Jit380/autoclarity-research/issues/4#issuecomment-7574018352) · [Usability review #5](https://github.com/Jit380/autoclarity-research/issues/5#issuecomment-7574029457). Her original site and any implementation work still await evidence. |

## Peer feedback and verification

- Mayumi reviewed the Plan and checked the FTC source. Her comments prompted two mechanic questions about diagnostic charges and approval for extra work and a clarification that the $8 fee is fictional. [Peer issue #11](https://github.com/Jit380/autoclarity-research/issues/11) · [Response and retest steps](https://github.com/Jit380/autoclarity-research/issues/11#issuecomment-7477983363) · [Application PR #2](https://github.com/Jit380/autoclarity/pull/2/files).
- Technical checks cover the shared save and retrieval flow and the later ZIP-discovery and quote-comparison changes. [Build checks](./build.md#engineering-verification) · [Improve evidence](./improve.md) · [Dashboard PR #10](https://github.com/Jit380/autoclarity/pull/10). Mayumi’s walkthrough used a 375 × 812 phone viewport. She verified the price-band and save/reopen behavior and flagged clipped totals, duplicate question prompts, small hotspots and quote comparisons that rely on the user confirming scope. The [A/B walkthrough](https://github.com/Jit380/autoclarity-research/issues/4#issuecomment-7574018352) and [feature review](https://github.com/Jit380/autoclarity-research/issues/5#issuecomment-7574029457) record the findings and suggestions. The [independent student A/B test](https://github.com/Jit380/autoclarity/issues/1) remains open.

## Follow-up on Mayumi’s feedback

Jit380’s [AI-assisted application update](https://github.com/Jit380/autoclarity/commit/905af59ed99ba7d21425ae1390def3ce1909b9f0) selects Brakes for the braking symptom, opens the chosen repair in Dashboard, provides larger system-list controls on phones, and stacks quote fields at narrow widths. Different entered scope notes hold back the low-quote callout. The app clarifies the benchmark’s limits and reports when known charges reconcile.

Automated local verification passed 23 unit tests and 18 browser scenarios. Checks covered Dashboard and Guided, the braking handoff, quote layout at 375 px, differing scope notes, ZIP discovery, and saved-estimate reload and reconciliation. Mayumi’s retest is pending.

[Source and pricing response](https://github.com/Jit380/autoclarity-research/issues/2#issuecomment-7575139004) · [A/B response](https://github.com/Jit380/autoclarity-research/issues/4#issuecomment-7575139261) · [Usability response](https://github.com/Jit380/autoclarity-research/issues/5#issuecomment-7575139694) · [Plan follow-up](https://github.com/Jit380/autoclarity-research/issues/11#issuecomment-7575139474)

Future work includes diagram hotspot placement, a second pricing reference with comparable coverage, a repair-specific local estimator flow, and restructuring Guided Review or managing multiple estimates. The outside-student comparison is separate from Mayumi’s teammate walkthrough.

## Teammate contribution opportunities

- [Retry keyboard focus](https://github.com/Jit380/autoclarity/issues/13)
- [ZIP paste validation](https://github.com/Jit380/autoclarity/issues/14)
- [Clear saved estimate confirmation](https://github.com/Jit380/autoclarity/issues/12)

Each issue is open for independent review, implementation, testing and a PR from the teammate’s own account. Add completed work and its commit, PR and test links to the [contribution verification issue](https://github.com/Jit380/autoclarity-research/issues/8).

[Presentation guide](./presentation.md)
