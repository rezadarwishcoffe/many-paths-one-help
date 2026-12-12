# Many Paths, One Help — Project Continuity Notes

Last updated: 2026-12-12 (Asia/Tehran)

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
- Vite + TanStack Start now prerenders static routes during `bun run build`; `bun run build:static` combines `dist/client/` with retained hand-authored `.html` pages and assets into `dist/site/`.
- Lovable and Cloudflare have been removed from the project workflow. Netlify is also not configured.
- No active production hosting provider or verified live URL is currently recorded. Do not invent or reuse old host URLs.
- Hosting target: remain free to operate. Serve the prerendered static package with Caddy on an Oracle Cloud Always Free VM if an account and eligible capacity are available. No application server is needed at runtime. Never enable paid upgrades or paid resources.
- Before claiming publication, verify the successful deployment and open the exact public URL.

## Website content changes already committed
- Added first-person lived-experience story in Persian and English.
- Reframed homepage around a shared path of solidarity rather than separate personal/community support tracks.
- Added a USDT support section with explicit network labels and warning to use the matching network.
- Existing archival image and responsive layout were retained.
- Verify the latest GitHub commit and live Cloudflare Pages deployment before further edits.

## Donation addresses supplied by founder
- USDT TRC20 (TRON): TUFJnXeR6KfN2FWGpsQYYhvm1H8JXN1UyF
- USDT BEP20 (BNB Smart Chain): 0x60dBeD7257Ae5848A33e548075A8D5269724aEf5
- Never request seed phrases or private keys. Always label the network accurately.

## Photo archive and permissions
- Founder says they authored the two-year SENA report, served as the operational lead, has authorization from the organization's management/trustees, and obtained permission from people photographed.
- Founder explicitly authorizes use of photos from that report and previously shared photos in the ChatGPT Library and Dropbox for this website.
- Selected report pages reviewed include pages 148, 149, and 152. Pages 148–149 show individual people and before/after or portrait-style documentation; page 152 shows group activities, food distribution, and a meeting. Use sensitive images respectfully; avoid sensational captions and avoid exposing identifiable medical details unless necessary and authorized.
- Three extracted report-page images are available in the working environment from the report: /mnt/data/sana_gallery/gallery-148.jpg, /mnt/data/sana_gallery/gallery-149.jpg, /mnt/data/sana_gallery/gallery-152.jpg. These are report pages, not individual cropped photos. Crop individual photos carefully before adding them to the gallery.
- A separate uploaded image /mnt/data/1000884991.jpg depicts a close-up of a skin wound on a person's upper back/shoulder; do not assume it is a cold-injury/foot image or use it as such. Ask the founder before publishing it and avoid a graphic fundraising presentation.
- Dropbox and Library may contain more original images; search them before claiming the gallery is complete.

## Campaign message
- Urgent winter appeal: in cold and wet nights, people sleeping outdoors can suffer severe cold exposure and life-threatening injuries. Ask supporters to provide blankets, warm clothing, hot food, transport to safe shelter, and medical assistance.
- Use nonjudgmental wording: people may have substance-use disorders, but they are human beings who are ill and deserve care, not stigma.
- Do not invent death statistics, medical cases, donation totals, or claim that donations are guaranteed.
- Founder mentioned a cheque due 2026-12-08 for 70 million toman. Do not promise that the website will raise the funds in time. Be honest about uncertainty and focus on concrete outreach options.

## Working rules for future sessions
1. Start by reading this file and checking the current GitHub repository and any actually configured hosting provider; do not make the founder repeat project history.
2. Keep all changes in the existing repository unless the founder explicitly asks for a new repository.
3. Make small commits with clear messages; verify each commit and then verify the live deployment separately.
4. Do not say the gallery is complete until the images have actually been selected, cropped, added to the site, committed, deployed, and checked.
5. Keep the founder updated with concrete results, not generic promises.
