# AI quality control

AI assisted the desk review and drafted these hypotheses. All decisions below require student or team approval. The [feature log](./decisions.md) records individual feature assumptions and proposed checks.

| AI suggestion considered | Primary source and what it establishes | Accuracy and correction | Decision, reason and verification |
|---|---|---|---|
| Position AutoClarity as the first repair explainer | [AAA](https://www.aaa.com/autorepair/) already links a dictionary and articles | Unsupported uniqueness claim | Decline. Test whether placing explanations beside a user's own quote helps |
| Infer fair pricing from a typed total | [RepairPal](https://repairpal.com/estimator) describes a model informed by location, parts and labor | A typed total lacks that basis | Decline price judgments. Test arithmetic and scope matching using known fixtures |
| Give drivers pictures of the problem | [Tekmetric](https://www.tekmetric.com/feature/digital-vehicle-inspection) describes technician inspection media | Generic illustrations cannot establish a condition on the user's vehicle | Revise to clearly labeled component education. Test for confusion |
| Choose a guided flow for beginners | [FTC](https://consumer.ftc.gov/articles/0211-auto-repair-basics) describes questions and estimate fields | The task is grounded. Interface preference is untested | Compare both layouts with the same rubric before choosing |
| Generate answers for any repair term | [AAA](https://www.aaa.com/autorepair/) shows a finite glossary is a viable content format | Broad generative accuracy and coverage are unverified | Test a reviewed lookup first. Verify matched, ambiguous and unknown terms |
| Cite a local dispute as evidence of widespread harm | [NJ settlement](https://www.nj.gov/oag/newsreleases10/pr20100503a.html) describes one matter | Generalization unsupported | Retain the case with date and limits. Ask interviewees about their own experiences |

### Proposed implementation choice for a later phase

JavaScript lookup against a versioned glossary makes the same reviewed entry reproducible and lets a reviewer trace each definition to a source. A limited glossary will miss abbreviations and spelling variants. For ambiguous or unmatched input, preserve the wording and suggest asking the shop. A generative service might cover more paraphrases, but its output would need evaluation for invented scope, charges and diagnostic claims. No comparative reliability result has been measured.

Before approval, assemble a reviewed set of known, ambiguous and unknown examples. Score exact concept matches, unsupported assertions and appropriate requests for clarification. A reviewer should be able to reproduce every glossary result. A future model experiment would need private server-side credential handling. No model connection is required for the research.
