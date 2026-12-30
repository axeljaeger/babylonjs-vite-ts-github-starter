# babylonjs-vite-ts-github-starter

Starter for BabylonJS, Vite, Typescript and Github

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?repo=axeljaeger/babylonjs-vite-ts-github-starter)

## Adopting the template

(Only strictly required if you plan to publish your package to npm)

- Adopt project name in `package.json` and `package-lock.json`:
- Search for `babylonjs-vite-ts-github-starter` and replace it with your package name.

## Development server

Run `npm install` and `npm run dev`, then open `http://localhost:3000`.

The dev server is only reachable from your own machine. To open the app on another device in a network you trust, run `npm run dev -- --host`.

## Bundle size report

Run `npm run build:analyze` to build with source maps and write a [Sonda](https://sonda.dev/) report to `dist/bundle-report.html`.

For every pull request, `.github/workflows/bundle-report.yml` creates the same report with [bundle-report-action](https://github.com/axeljaeger/bundle-report-action). A comment on the pull request shows the sizes, the changes compared to the target branch and a link to the report. The report is also in the **Artifacts** tab of the pull request, once you enable **Pull Request Artifacts** in the feature preview of your GitHub account.

## Browser test

`npm run test:e2e` builds the app, opens it in a real browser and checks that the 3D scene appears. Before the first run, install the browser with `npx playwright install chromium`. The same test runs for every pull request and before every deployment.

## Deployment to github pages

The repository is prepared to build and publish to github-pages on every push to the default branch. Other branches are only built.
You have to enable github pages in your project: Open **Settings** → **Pages** and select **GitHub Actions** as the source.

The build uses relative paths, so it works for any repository name.

If you want to publish only on release, change the trigger in the workflow file `publish-to-pages.yml`.

## Automatic dependency upgrades

The repository is prepared to have [dependabot](https://github.com/dependabot) automatically create pull requests for outdated dependencies.

In your own project, updates are not merged automatically. To let `.github/workflows/pull-request.yml` merge minor and patch updates as soon as all workflows succeed, open **Settings** → **Secrets and variables** → **Actions** → **Variables** and create the variable `DEPENDABOT_AUTO_MERGE` with the value `true`.

## Related work:

- https://github.com/paganaye/babylonjs-vite-boilerplate
  This repository is more opinionated compared to papaganaye's work:
  - Change to babylon playground code to use the tree-shakeable imports.
  - Prepare github infrastructure: Deploy to github-pages and using dependabot.
