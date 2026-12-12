# Project guidance

- This repository is the source of truth. Do not assume any visual editor or hosting vendor is connected.
- Historical source facts and the public contact channel live in `src/lib/sana.ts`, covered by `src/test/sana.test.ts` — one source so dates, report references and contact details cannot drift.
- Shared bilingual language state and navigation live in `src/lib/language.tsx` and `src/components/site-shell.tsx`; bilingual page content and metadata are centralized in `src/lib/site-content.ts` so routes stay aligned.
- Media/report gallery content uses the shared page registry and existing verified source references; absent source files have no download or image links, preventing fabricated media and dead controls.
- No third-party analytics or cookies on the page — privacy promise stated in the page copy.
- The current hand-authored static website is copied by `bun run build:static`; the TanStack Start application is built separately by `bun run build`. Keep both paths explicit until one is deliberately retired.
- Hosting must remain free to operate. Prefer static delivery for public pages; use an Always Free server only for features that genuinely require a backend. Never silently introduce paid services or usage-based billing.
- Do not claim that a website is live until a real deployment URL has been confirmed and checked.
