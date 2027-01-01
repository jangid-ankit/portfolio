# Development and deployment

Work on a branch, open a PR against `main`, and verify the Vercel preview before merging. **Merging to `main` starts a production deployment.** GitHub Actions tests the code. Vercel builds and serves the site independently.

See [README.md](README.md) for setup, [AGENTS.md](AGENTS.md) for architecture and [state.md](state.md) for the current release and pending work.

## From change to release

| Event | GitHub Actions | Vercel |
| --- | --- | --- |
| Push a feature branch without a PR | No automatic run | Builds a preview for the branch |
| Open or update a PR to `main` | Runs `verify` and `preview`. Eligible PRs also run `hosted-preview`. | The hosted check uses the deployment for the PR’s head commit. |
| Merge into `main` | Runs `verify` and `preview` again | Builds production in parallel and serves it at [jangidankit.com](https://jangidankit.com) |
| Manually run the workflow | Runs `verify` and `preview` | No deployment triggered by the workflow |
| Edit an existing article in Notion | No workflow | Article content refreshes through [incremental static regeneration](docs/phase-7/README.md) |

The [workflow](.github/workflows/nextjs.yml) defines the jobs. The [branch ruleset](.github/rulesets/main.json) makes them mandatory **only after an owner activates it in GitHub**. Check [live rules](https://github.com/jangid-ankit/portfolio/settings/rules) or run `gh api repos/jangid-ankit/portfolio/rules/branches/main`. A green check alone does not confirm enforcement.

## 1. Develop and test locally

Start with a clean working tree. Replace the example branch name with one describing the change.

```sh
git status --short --branch
git switch main
git pull --ff-only origin main
git switch -c feat/project-gallery
npm ci
npm run dev
```

Use Node.js 22.12+ and Chrome. The homepage works without Notion. For live articles, use the [environment variables](README.md#local-development) in an untracked `.env.local`.

Stop the dev server before the production build. Both processes write to `.next/`.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run test:preview
```

The [preview script](tests/preview.sh) starts and stops its own server on `127.0.0.1:35431`. It uses fixture articles and the Chrome installation on the machine. For a manual production check with real Notion data, run `npm start` separately. The full CI metadata and media checks have their own [SEO](docs/phase-3/README.md), [asset](README.md#hosting) and [ISR](docs/phase-7/README.md) instructions.

## 2. Open a PR and check the preview

After committing the intended files, push the branch and open a PR in GitHub or use the GitHub CLI.

```sh
git push -u origin HEAD
gh pr create --base main --fill
gh pr checks --watch
```

| Job | What it exercises | Where to investigate |
| --- | --- | --- |
| `verify` | Lint, types, unit tests, production build, metadata, asset headers, image resizing and ISR recovery | Open the first failing step in [Actions](https://github.com/jangid-ankit/portfolio/actions). The Phase 7 fixture deliberately fails one request to test recovery. |
| `preview` | Local production build with Chrome, WebGL and fallback stills, responsive layouts, keyboard navigation, motion preferences and a sample article | Run `npm run test:preview` after building. [Web Vitals](docs/phase-8/README.md) must include LCP, INP and CLS. CI fails if CLS exceeds 0.1. Other timings are diagnostic. |
| `hosted-preview` | Protected Vercel deployment in mobile Chrome with reduced motion, tab switching, live article pages, first image on each page and return navigation | Check the [deployment lookup](tests/vercel-preview.mjs) and [browser test](tests/hosted-preview.mjs). The lookup waits up to ten minutes for the exact PR commit. |

The hosted job runs on same-repository PRs and skips forks and Dependabot runs. A manual workflow run cannot substitute for the hosted check. For visual changes, open the deployment linked to the current commit and inspect the affected layout and interactions. The hosted smoke test samples one image per article and leaves full 3D coverage to the local suite.

- **No matching deployment** — Compare the PR head SHA with the Vercel deployment source. Check build logs and the expected project domain before retrying.
- **Vercel sign-in or authorization failure** — Follow the [owner setup guide](.github/rulesets/README.md). After adding or rotating the secret, rerun the failed job. Keep preview protection enabled.
- **Fixtures pass but live articles fail** — Check the Preview environment’s Notion access, database properties and article slugs. The hosted check currently expects four featured links and an image in each article.

Keep the branch current with `main`. After changes, wait for the latest checks and review the final diff. The proposed ruleset allows solo contributors to merge without a second reviewer.

## 3. Verify production

After an approved merge, check the [main workflow](https://github.com/jangid-ankit/portfolio/actions/workflows/nextjs.yml?query=branch%3Amain) and [Vercel deployments](https://vercel.com/iamjangidankit-gmailcoms-projects/jangidankit-web/deployments). Match the production deployment to the merge result on `main`, which can differ from the PR head SHA.

```sh
git fetch origin
git rev-parse origin/main
curl -fsSL -o /dev/null -w '%{http_code} %{url_effective}\n' https://jangidankit.com/
site=https://www.jangidankit.com
node docs/phase-3/check-seo.mjs "$site" "$site"
```

Expect HTTP 200 on the `www` site. Check the changed feature on desktop and mobile, open a project and return to Work. For performance changes, repeat `node docs/phase-8/measure.cjs "$site"` under comparable conditions. Protected previews can have different network and toolbar overhead.

If production regresses, identify the last known good deployment and the offending change. For a code rollback, open a revert PR against `main`, run the same checks and verify production again. For an urgent hosting rollback, coordinate with the owner and reconcile `main` afterward so the next deployment keeps the fix.

## Configuration and cost

- Vercel needs `NOTION_TOKEN` and `NOTION_PROJECTS_DB_ID` at runtime in both Preview and Production. Set `NEXT_PUBLIC_WEBSITE_URL` to the public origin before building. [Speed Insights](docs/phase-8/README.md#field-measurements) is optional.
- GitHub Actions uses `VERCEL_AUTOMATION_BYPASS_SECRET` for the hosted job. Keep it out of client code, local fixtures, logs and PRs. No manual share link is needed for routine checks.
- The workflow uses standard GitHub runners on this public repository and the existing Vercel Hobby preview. Hosted checks consume quota. Review [cost assumptions and owner settings](.github/rulesets/README.md#checks-and-cost) before changing repository visibility or hosting plans.
