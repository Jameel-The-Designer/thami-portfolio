# Creative Strategy case study: status and handoff

Last updated: 2026-12-08. Not deployed (docs/ is in .vercelignore).

## Where things stand

- Branch `case-study/creative-strategy` holds the finished page. It is NOT merged to `main` and NOT on production.
- Preview (needs a Vercel login, or a share link from the Vercel dashboard):
  https://thami-portfolio-git-case-s-d1dad4-jameel-the-designers-projects.vercel.app/work/creative-strategy
- Waiting on Thami: an explicit "ship it", plus answers to "Facts to confirm" 1 to 5 at the bottom of `case-study.md` in this folder.
- This branch is rebased on `main` at dcddbfb (source media, encode toolkit and README added by another session the same evening). If `main` moves again, rebase before merging; if `.vercelignore` conflicts, keep every line from both sides.
- The original PC used for this work may be wiped. Everything needed is in this repo. Nothing lives only on that machine except `.env.local` (recreate as below) and Claude's own local memory notes, whose content is covered by this file.

## How deploys work now

- The Vercel project `thami-portfolio` is connected to this GitHub repo.
- Push to `main` = production deploy to thaminqola.co.za. Push to any other branch = preview deploy.
- To ship: rebase this branch on the latest `main`, merge into `main`, push. Then check https://thaminqola.co.za/work/creative-strategy returns 200 with the new content.
- To roll back: in Vercel, promote the previous production deployment.

## Setting up on another machine

```
git clone https://github.com/Jameel-The-Designer/thami-portfolio.git
cd thami-portfolio
git checkout case-study/creative-strategy
npx serve .        # local preview with clean URLs, open /work/creative-strategy
```

- `.vercel/project.json` (project and team IDs, not secret) is committed, so the Vercel CLI is already linked after cloning. Log in once with `npx vercel login`.
- Not in git on purpose (the repo is public): `.env.local`, which holds a Vercel token. Only needed for CLI work; recreate with `npx vercel env pull`.

## Files

- `work/creative-strategy.html`: the page (hand-built static HTML, no build step).
- `css/case-study.css`: reusable case-study layout, built only on the tokens in `css/style.css`. Other work pages can adopt it by adding the stylesheet and the `cs-*` markup.
- `assets/images/creative-strategy/`: hero, OG image, carousel, stories, Reel and poster, unchanged from the supplied package.
- `docs/case-studies/creative-strategy/case-study.md`: source copy, front matter and results gate. `claude-code-prompt.md`: the original build brief.

## Updating the page later

- Results: while `results` is null the page shows only "What I'm measuring". When real figures exist (with period and source), add the Measured block with exactly those values. Never estimate.
- Beauty gallery: if A1 to A5 and B1 to B7 are produced, put them in `assets/images/creative-strategy/beauty/` and add the gallery where the OPTIONAL GALLERY comment sits in `case-study.md` (after "The visual direction").
- Copy changes from "Facts to confirm" (verbs, "designed to trigger", how Loadbearing is described) go in both `case-study.md` and the HTML.

## Build decisions and assumptions

- The H3 reads "What I'm measuring". "(default state)" in the source was treated as a build note.
- Labels written for accessibility only: video `aria-label` "Loadbearing Reel", story strip "Loadbearing story set, 5 frames".
- The end CTA reuses the header's `.navbar__cta` style and link (`/#contact`), slightly larger.
- No sitemap exists, so none was added. The home page card had no "coming soon" label, so the home page is unchanged.

## Verification (2026-12-08)

- Screens checked at 375, 768, 1280, 1536 locally and on the preview: no horizontal scroll, all 18 images and the video load, headings in order, table stacks into cards under 640px.
- Full-page screenshots of the final preview: `screenshots/creative-strategy-{375,768,1280,1536}.jpg` in this folder. In full-page captures the fixed header appears mid-image and the footer columns look empty because they fade in on scroll; both are fine in a real browser.
- Grep clean: no em dashes, TODO, [ADD, "cooking", "15 July", no figures in Results.
- Lighthouse, local (mobile / desktop): performance 61 / 53, accessibility 92 / 95, best practices 96 / 96, SEO 100 / 100.
- Lighthouse, preview (mobile / desktop): performance 54 / 83, accessibility 92 / 95, best practices 96 / 96, SEO 66 / 66 (previews are noindex; production will not be).
- Untouched live page /work/creative-direction for comparison (mobile / desktop): performance 76 / 54, accessibility 88 / 93, SEO 91 / 91.

## Known site-wide issues (pre-existing, not caused by this page)

- `assets/images/headshot.png` is 5.9 MB (1792x2390) but shows at 36 to 52 px in the header and footer of every page. It is about 94% of this page's weight. With it blocked, this page scores 80 mobile / 93 desktop for performance. Biggest single fix for the whole site.
- `js/work.js` inserts the "Home" button above the category row after load: layout shift of about 0.09 (desktop) to 0.14 (mobile) on every work page.
- Accessibility: the lightbox is `aria-hidden` but contains focusable buttons; footer uses `h4` after `h2`; header avatar alt repeats the name next to it; category-row links have no accessible name on mobile (label hidden, icon `aria-hidden`).
- `/favicon.ico` returns 404 on every page.
- Em dashes remain in `index.html` meta tags and some CSS comments; `index.html` `og:url` and `og:image` still point at thami-portfolio-one.vercel.app.
