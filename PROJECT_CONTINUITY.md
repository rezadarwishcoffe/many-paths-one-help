# Many Paths, One Help — Project Continuity Notes

Last updated: 2026-12-27 (Asia/Tehran)

## Purpose and story
- Website/project name: Many Paths, One Help / From the Streets, With Hope.
- The founder has personally experienced homelessness and wants to help people still sleeping rough, especially during cold and rainy weather in Mashhad.
- Use a humane, non-stigmatizing tone. Do not describe people experiencing homelessness or addiction as burdens, parasites, or less deserving. Emphasize that addiction is an illness/health issue and that every person deserves warmth, safety, food, and dignity.
- Core first-person story approved by the founder:
  > من هم روزی بی‌سرپناه بودم. از آن روزها عبور کردم، اما تجربه‌شان را فراموش نکردم. همین تجربه باعث شد بخواهم کنار آدم‌هایی بایستم که هنوز با تنهایی، بی‌پناهی و سختیِ گذران هر روز روبه‌رو هستند.
- English version:
  > I have experienced homelessness myself. I moved beyond those days, but I have not forgotten them. That experience is why I want to stand beside people who still face isolation, insecurity and the daily struggle to get by.
- Do not impose a rigid split between the founder's own support and aid for homeless people. The founder explicitly wants one shared path of solidarity and help.

## Repository and hosting
- GitHub repository: https://github.com/rezadarwishcoffe/many-paths-one-help
- Source of truth: this repository.
- Current application framework: Vite + TanStack Start + React.
- Vite base path: `/many-paths-one-help/`.
- Vite + TanStack Start prerenders static routes during `bun run build`; `bun run build:static` combines `dist/client/` with retained hand-authored `.html` pages and assets into `dist/site/`.
- Current hosting target: GitHub Pages through the custom GitHub Actions workflow `.github/workflows/deploy-pages.yml`.
- Intended default project-site URL: https://rezadarwishcoffe.github.io/many-paths-one-help/
- No custom domain is configured or intended. Do not add any custom domain, `CNAME` file, or domain-specific DNS instructions unless the founder explicitly requests it and confirms control of the domain.
- The mistakenly entered domain name from the initial setup was removed by the founder. It must not be reintroduced in project files or documentation.
- The deploy workflow verifies that `dist/site/CNAME` is absent before deploying. The source file `public/CNAME` is also absent.
- The public URL and latest Actions deployment still need a live check; a commit or successful build alone is not proof that the website is reachable.
- Keep hosting free. Do not enable paid upgrades, paid add-ons, or usage-based resources. Do not reintroduce Lovable, Cloudflare Pages, Netlify, or an Oracle/Caddy host unless the founder explicitly changes the plan.

## Website content and implementation status
- The public site has bilingual Persian/English content and TanStack-rendered routes alongside retained hand-authored legacy `.html` pages.
- A personal support request page and USDT donation instructions exist.
- Support requests are submitted to the Supabase `support_requests` table. The migration enables row-level security and grants public anonymous insertion only; there is no public read policy in the migration.
- The displayed USDT addresses are:
  - TRON / TRC20: TUFJnXeR6KfN2FWGpsQYYhvm1H8JXN1UyF
  - BNB Smart Chain / BEP20: 0x60dBeD7257Ae5848A33e548075A8D5269724aEf5
- The site currently states that it does not process card payments or automatically verify blockchain transfers. Do not imply otherwise.
- No verified live deployment has been confirmed in this review. The public URL and workflow run must be checked after network access is available.
- A browser-based content-management interface for adding/editing/removing posts and photos has not been confirmed in the current source review. Treat it as not implemented until the code is inspected and tested; content changes currently appear to require source/repository edits.
- Do not claim the gallery is complete until images have actually been selected, cropped, added to the site, committed, deployed, and checked.

## Donation addresses supplied by founder
- USDT TRC20 (TRON): TUFJnXeR6KfN2FWGpsQYYhvm1H8JXN1UyF
- USDT BEP20 (BNB Smart Chain): 0x60dBeD7257Ae5848A33e548075A8D5269724aEf5
- Never request seed phrases or private keys. Always label the network accurately.

## Photo archive and permissions
- Founder says they authored the two-year SENA report, served as the operational lead, has authorization from the organization's management/trustees, and obtained permission from people photographed.
- Founder explicitly authorizes use of photos from that report and previously shared photos in the ChatGPT Library and Dropbox for this website.
- Selected report pages reviewed include pages 148, 149, and 152. Pages 148–149 show individual people and before/after or portrait-style documentation; page 152 shows group activities, food distribution, and a meeting. Use sensitive images respectfully; avoid sensational captions and avoid exposing identifiable medical details unless necessary and authorized.
- Three extracted report-page images were previously available in the working environment from the report: /mnt/data/sana_gallery/gallery-148.jpg, /mnt/data/sana_gallery/gallery-149.jpg, /mnt/data/sana_gallery/gallery-152.jpg. These are report pages, not individual cropped photos. Crop individual photos carefully before adding them to the gallery.
- A separate uploaded image previously discussed depicts a close-up of a skin wound on a person's upper back/shoulder; do not assume it is a cold-injury/foot image or use it as such. Ask the founder before publishing it and avoid a graphic fundraising presentation.
- Dropbox and Library may contain more original images; search them before claiming the gallery is complete.

## Campaign message
- Urgent winter appeal: in cold and wet nights, people sleeping outdoors can suffer severe cold exposure and life-threatening injuries. Ask supporters to provide blankets, warm clothing, hot food, transport to safe shelter, and medical assistance.
- Use nonjudgmental wording: people may have substance-use disorders, but they are human beings who are ill and deserve care, not stigma.
- Do not invent death statistics, medical cases, donation totals, or claim that donations are guaranteed.

## Working rules for future sessions
1. Start by reading this file and checking the current GitHub repository and configured hosting provider; do not make the founder repeat project history.
2. Keep all changes in the existing repository unless the founder explicitly asks for a new repository.
3. Make small commits with clear messages; verify each commit and then verify the live deployment separately.
4. Do not say the gallery is complete until the images have actually been selected, cropped, added to the site, committed, deployed, and checked.
5. Keep the founder updated with concrete results, not generic promises.
