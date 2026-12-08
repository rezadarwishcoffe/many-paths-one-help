# Many Paths, One Help

A bilingual Persian/English public landing page for a project with two clearly separated purposes:

1. Personal support for the project organizer.
2. Community aid for people experiencing homelessness.

The current site is intentionally a lightweight static page so it can be published first and expanded gradually. No payment destination is published until it is verified and clearly attributed to the correct purpose.

## Hosting and deployment

- Source of truth: this GitHub repository.
- Hosting and deployment: Cloudflare Pages, connected directly to the GitHub repository.
- Netlify is not part of the build, hosting, or deployment workflow.
- Cloudflare Pages framework preset: None.
- Build command: `bun run build:static`.
- Build output directory: `dist`.
- The static build copies `index.html`, `assets/`, and `public/` into `dist/`; it does not run the TanStack/Worker deployment pipeline.

The existing application source remains in the repository for future development.
