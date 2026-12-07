# AutoClarity research

IS117-005 group discovery record for a proposed repair estimate explanation service. The intended reader is a teammate, instructor or hiring manager tracing a customer problem through source checks, a design choice and a measurable test.

## Read the record

[Review 2 plan](docs/plan.md) covers the two designs, user stories, review process and verification plan.

Start with [the shared record](docs/index.md), [competitive matrix](docs/competition.md), [peer feedback](docs/peer.md), [contributions](docs/team.md) and [Canvas audit](docs/submission.md).

[Live research website](https://jit380.github.io/autoclarity-research/) · [Publication verification](https://github.com/Jit380/autoclarity-research/issues/9)

## Run

Use Node 22, run `npm ci`, then `npm run docs:dev`. For a production preview, run `npm run docs:build` followed by `npm run docs:preview`.

## Repository guide

- `docs/` contains the research pages and Review 2 plan.
- `docs/.vitepress/` contains navigation, theme and styling.
- `.github/workflows/pages.yml` builds on main and deploys the static site.
- `.github/ISSUE_TEMPLATE/` contains the genuine peer feedback form.
- `issue-drafts.md` contains the tracking issues prepared for publication.

Select GitHub Actions in Settings → Pages. After a successful run, open the reported deployment URL, follow all navigation including Sources and Submission, and record the run, commit and public verification in the publication issue. Keep genuine student checks pending until performed.

[Review 3 evidence](docs/build.md) · [Application repository](https://github.com/Jit380/autoclarity)
