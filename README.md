# thaminqola.co.za

Static portfolio site (plain HTML, CSS and JS; no build step). `vercel.json` turns on clean URLs.
Hosted on Vercel project `thami-portfolio` (team `jameel-the-designers-projects`).

## Continue on another PC

```bash
git clone https://github.com/Jameel-The-Designer/thami-portfolio.git
cd thami-portfolio
npx vercel link --yes --project thami-portfolio --scope jameel-the-designers-projects   # .vercel/project.json is already committed
npx vercel env pull .env.local   # only if you need the env vars; .env.local holds a token and is never committed
```

Deploy: `npx vercel deploy --prod --yes`. If the project is connected to GitHub, pushing to `main` also deploys to production.

## Content Creation showcase (`/work/content-creation`)

- Copy: `js/content-showcase-data.js`. Every entry is `draft: true`, and `roleConfirmed: false` means the "Role" line is a placeholder.
- Behaviour: `js/content-showcase.js`. Styles: `css/content-showcase.css`. Uses only the existing tokens from `css/style.css`.
- Media served: `assets/content-creation/<slug>-loop.mp4` (card, muted, under 4 MB), `<slug>.mp4` (modal, with audio, under 12 MB), `<slug>.webp` (poster).
- Originals: `source-media/content-creation/originals/`. `SOURCES.md` maps each slug to its original filename. `contact-sheets/` holds the frames the copy was written from.
- Re-encode: install ffmpeg (`winget install Gyan.FFmpeg`) and node, then run `bash tools/encode-content-media.sh` from the repo root. Loop start times are in `tools/content-media.txt`.

## Not deployed

`.vercelignore` keeps these out of production: `source-media/`, `tools/`, `README.md`, `SESSION_NOTES_*.md`, `work-page-copy.md`, `graphify-out/`, `.claude/`, `.env*`.

## Rollback

- Undo the showcase in code: `git revert f7ce4b4`, then deploy.
- Instant rollback to the site as it was before the showcase: `npx vercel rollback dpl_EYB9f7fy52S6JD8xtSX7h36phq4b --scope jameel-the-designers-projects`
