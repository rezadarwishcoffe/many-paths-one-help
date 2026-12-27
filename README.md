# Many Paths, One Help

A bilingual Persian/English public-interest website documenting community support work and a separate personal support request. The project aims to stay lightweight, accessible, privacy-conscious, and free to operate.

## Repository and build paths

- Source of truth: this GitHub repository.
- Current application framework: Vite + TanStack Start + React.
- Application build: `bun run build` (Vite + TanStack Start with static prerendering enabled).
- Deployable static package: `bun run build:static` after `bun run build`.
- Static packaging combines TanStack prerendered routes from `dist/client/` with the existing hand-authored `.html` service pages and their assets into `dist/site/`.
- Tests: `bun run test`.

The public homepage and modern routes now come from TanStack prerender output. Existing hand-authored `.html` pages remain available alongside them for compatibility.

## Hosting status

The project is published through GitHub Pages using the custom GitHub Actions workflow at `.github/workflows/deploy-pages.yml`. The intended default project-site address is:

https://rezadarwishcoffe.github.io/many-paths-one-help/

No custom domain is intended for this project. The repository contains no `CNAME` file. Keep the GitHub Pages **Custom domain** setting blank as well; that setting could not be independently inspected during this repository review. Do not add a `CNAME` file or configure a custom domain unless the project owner explicitly requests it and confirms control of the domain. The deploy workflow builds `dist/site/`, verifies that no `CNAME` file is present in the output, and deploys that directory.

A successful build or deployment alone does not prove that the public URL is reachable; verify the published URL separately after each deployment.

Do not enable paid upgrades, paid add-ons, or usage-based resources. GitHub Pages remains the intended free hosting platform.

## Project rules

- Keep personal support clearly distinct from organizational/community records.
- Do not publish unverified claims, identifiable beneficiary details, or unapproved photos.
- Do not add analytics, advertising cookies, paid services, or external dependencies without a clear need.
