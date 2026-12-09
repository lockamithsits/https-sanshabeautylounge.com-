# SanSha Beauty Lounge

A static website built with HTML, CSS and JavaScript. Booking and pricing enquiries open SanSha's WhatsApp number; the salon confirms prices and appointments directly.

## Local development

Run `python -m http.server 8000` in the repository and open http://localhost:8000. Edit `catalogue.js` to update treatment data, then run `python build-service-pages.py` and commit the regenerated pages.

## Deploy on Cloudflare Pages

In the Pages project → **Settings → Build**:

- Framework preset: **None**
- Build command: `bash build.sh`
- Build output directory: `dist` (also set in `wrangler.jsonc`)

`build.sh` copies only the public site files (HTML, CSS, JS, `media`, `fonts`) into `dist/`, so scripts and docs never go live. Every push to `main` redeploys. Add `sanshabeautylounge.com` under **Custom domains**.

## Checks (optional)

Run `python3 scripts/verify_site.py` to check that every page has one h1 and that every local link and asset exists.
