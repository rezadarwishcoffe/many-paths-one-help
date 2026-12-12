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

GitHub Pages is configured as the free static host and deploys `dist/site/` through `.github/workflows/deploy-pages.yml`. The custom domain is `sana.homeless.ngo`; `public/CNAME` keeps that domain in the published artifact.

The GitHub Pages configuration currently has the custom domain set, but public DNS for `sana.homeless.ngo` is not resolving. The public site and HTTPS therefore cannot be confirmed until the domain's DNS is corrected and the deployed domain is checked. Do not treat a successful build or deployment as proof that the site is live.

Do not enable paid upgrades, paid add-ons, or usage-based resources. GitHub Pages remains the intended free hosting platform.

## Project rules

- Keep personal support clearly distinct from organizational/community records.
- Do not publish unverified claims, identifiable beneficiary details, or unapproved photos.
- Do not add analytics, advertising cookies, paid services, or external dependencies without a clear need.
