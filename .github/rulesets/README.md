# Required checks on main

The [branch ruleset](main.json) requires a PR targeting `main` that is up to date with the base branch and passes two GitHub Actions checks. No second reviewer is required. Force pushes and branch deletion are blocked. The ruleset has no bypass actors.

## Activate once

Committing JSON alone does not enable branch protection. After both checks have run on the setup PR, a repository admin can open [Rulesets](https://github.com/transientperpetual/portfolio/settings/rules), choose **New ruleset → Import a ruleset**, load `main.json`, confirm **Active** and save. Alternatively, from the root of the setup branch as the owner, run:

```sh
gh api --method POST repos/transientperpetual/portfolio/rulesets --input .github/rulesets/main.json
gh api repos/transientperpetual/portfolio/rules/branches/main
```

Use only one activation method. If the ruleset already exists, edit it in Settings. Confirm that both `verify` and `preview` appear as required checks on the PR before merging. Update the live rule if either job is renamed.

## What runs

- `verify` checks lint, types, unit tests, production compilation, metadata, generated assets and ISR recovery.
- `preview` builds the PR merge result, starts a temporary local server with fixture articles, then exercises Chrome against it. Missing models, WebGL fallback, mobile layouts, keyboard controls, article content and navigation are checked. Lab timings are logged. Missing Core Web Vitals or CLS above 0.1 fail the job. Run `npm ci && npm run build && npm run test:preview` locally with Chrome installed and port 35431 free.

Both jobs use standard Ubuntu runners on this public repository, with read-only contents access, no uploaded artifacts and no deployment credentials. Keep the repository public to retain free standard runner minutes. The browser job does not contact a protected Vercel preview or live Notion. Vercel's existing deployments are separate. Only the CI setup branch is excluded from Vercel builds.
