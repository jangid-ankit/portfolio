# Required checks on main

See [dev.md](../../dev.md) for everyday development and releases. Once active, [main.json](main.json) requires an up-to-date PR with passing checks before merging. Solo maintainers can merge without a second reviewer. The rule blocks force pushes and deletion and has no bypass actors. Committing this file does not activate it.

## Configure the hosted check

Skip this section if the hosted check already passes. Repeat it when rotating the secret.

1. In the [Vercel project](https://vercel.com/iamjangidankit-gmailcoms-projects/jangidankit-web/settings/deployment-protection), open **Settings → Deployment Protection → Protection Bypass for Automation**. Generate a project secret. Keep preview protection enabled. See [Vercel's instructions](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation).
2. Save that value as `VERCEL_AUTOMATION_BYPASS_SECRET` in [GitHub Actions repository secrets](https://github.com/jangid-ankit/portfolio/settings/secrets/actions/new). Never paste the value into a PR or commit. Rerun the failed hosted job after adding the secret.

## Activate or update the ruleset

Once the setup PR checks pass, download [main.json](main.json). Open [GitHub Rulesets](https://github.com/jangid-ankit/portfolio/settings/rules) and choose **New ruleset → Import a ruleset**. Select the JSON, confirm **Active** and save. Confirm the PR shows required checks named `verify`, `preview` and `hosted-preview`. Update the live rule if renaming jobs.

If the ruleset already exists, edit it in Settings. For a first-time import, a repository admin can use the following commands from the setup branch instead of the UI.

```sh
gh api --method POST repos/jangid-ankit/portfolio/rulesets --input .github/rulesets/main.json
gh api repos/jangid-ankit/portfolio/rules/branches/main
```

## Checks and cost

The [PR workflow](../../dev.md#2-open-a-pr-and-check-the-preview) describes all three jobs. The hosted job uses a repository secret, so restrict write access to trusted contributors. If the Vercel team or project changes, review the domain checks in [deployment lookup](../../tests/vercel-preview.mjs) and [browser authentication](../../tests/hosted-preview.mjs).

[Standard GitHub runners are free on public repositories](https://docs.github.com/en/billing/concepts/product-billing/github-actions). The workflow uploads no artifacts and uses no paid runner, cloud browser, or Actions dependency cache. Hosted tests use the existing preview and consume [Vercel Hobby](https://vercel.com/docs/plans/hobby) quota. Revisit the workflow before switching to a paid hosting plan or making the repository private.
