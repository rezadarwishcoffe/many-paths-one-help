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

No hosting provider is currently configured in this repository. Previous Lovable and Cloudflare references have been removed; Netlify is not configured either.

The target is a genuinely free deployment with room to grow:
1. Prefer static hosting for public pages whenever possible.
2. Use an Oracle Cloud Always Free VM only if a real server-side feature is needed or static hosting is not sufficient.
3. Do not enable paid upgrades, paid add-ons, or usage-based resources.
4. Never publish a guessed URL. Add the public URL here only after deployment succeeds and the live site is checked.

## Project rules

- Keep personal support clearly distinct from organizational/community records.
- Do not publish unverified claims, identifiable beneficiary details, or unapproved photos.
- Do not add analytics, advertising cookies, paid services, or external dependencies without a clear need.
