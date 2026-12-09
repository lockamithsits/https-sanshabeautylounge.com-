# SanSha Beauty Lounge

A static website built with HTML, CSS and JavaScript. Booking and pricing enquiries open SanSha's WhatsApp number; the salon confirms prices and appointments directly.

## Local development

Run `python -m http.server 8000` in the repository and open http://localhost:8000. Edit `catalogue.js` to update treatment data, then run `python build-service-pages.py` and commit the regenerated pages.

## Deploy on Cloudflare

The site deploys as a Cloudflare Worker with static assets (`wrangler.jsonc`). `.assetsignore` keeps scripts, docs and repo files off the live site.

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → pick this repo.
2. Build command: leave empty. Deploy command: `npx wrangler deploy`.
3. Save and deploy. Every push to `main` redeploys automatically.
4. Add the custom domain `sanshabeautylounge.com` under the Worker's **Settings → Domains & Routes**.

To deploy from your own computer instead: `npx wrangler login` then `npx wrangler deploy`.

## Checks (optional)

Run `python3 scripts/verify_site.py` to check JavaScript syntax, that the generated service pages are up to date, and that every local link and asset exists.
