# Claude Code prompt: publish the Creative Strategy case study

Paste everything below the line into Claude Code, started in the root of the thaminqola.co.za portfolio repo. Before you do, put the two items from the zip into the repo root:

```
_incoming/creative-strategy/case-study.md
_incoming/creative-strategy/assets/   (all the jpg and mp4 files)
```

Use Git Bash for every command (never PowerShell or CMD).

---

## Role and goal

You are working on my personal portfolio, https://thaminqola.co.za (Thami Nqola, brand marketer and digital strategist, Johannesburg). Replace the placeholder page at **/work/creative-strategy** with a finished, editorial case study titled **"Sell the Image, Not the Product"**, using the copy and assets I've supplied. Deploy it to a Vercel preview first, verify it, then stop and wait for my approval before touching production.

The outcome I care about: a prospective client or employer lands on this page, understands in 30 seconds that I think strategically and build what I plan, and reaches the "Get in Touch" button. Every decision below serves that.

## What exists today (observed on the live site, verify against the repo)

- The site is a single-page portfolio with anchor navigation (Work, About, Process, Contact), plus a "Get in Touch →" button. It appears to be hosted on Vercel and uses `/assets/images/` paths. The framework is not stated, so find out (static HTML, Astro, Next, Vite or something else).
- The home page has a "Work" section ("Designed, Built & Shipped") listing six categories, each linking to `/work/<slug>`: ai-ads-marketing, brand-development, content-creation, creative-direction, creative-strategy, web-development.
- `/work/creative-strategy` is a placeholder. It has: header (headshot, name, nav, "Get in Touch →"), a category row (Creative Direction, Creative Strategy as current, Web Development), a "Work / 05" label, the H1 "Creative Strategy", the subtitle "Brand Marketer & Digital Strategist", a description ("Brand positioning, messaging architecture, and campaign strategy."), a "Sorry, this one's still cooking" notice that says to check back after 15 July, a bio block with headshot, and a footer (nav repeat, Connect column with LinkedIn, email, Instagram, a note that more case studies are available on request, "© 2026 Thami Nqola").
- There is no case-study template anywhere. You will create one.

## Inputs

- `_incoming/creative-strategy/case-study.md`: the full copy, with YAML front matter (slug, SEO title and description, OG image, `results` gate) and HTML comments that act as build instructions. **Use the copy verbatim.** Do not rewrite, shorten, "improve" or add to the wording. The "Facts to confirm" and "Alt text" sections at the bottom are not page content.
- `_incoming/creative-strategy/assets/`: `two-worlds-hero.jpg` (1600x900), `og-creative-strategy.jpg` (1200x630), `carousel-01.jpg` to `carousel-10.jpg` (1080x1350), `story-01.jpg` to `story-05.jpg` (720x1280), `reel-poster.jpg` (720x1280), `loadbearing-reel-720.mp4` (720x1280, about 4 MB, 30 seconds, has audio).

## Step 0: Recon (read only, no edits yet)

1. Identify the framework, build tooling, where the `/work/*` pages live, how the header, footer and category row are produced (shared partial, layout component or duplicated per page), and the CSS approach (tokens, utility classes, plain CSS).
2. Extract the existing design language from the live CSS: fonts, colour tokens, spacing scale, button styles, border radii. The new page must look like it belongs to this site. Do not introduce new fonts or a new palette.
3. Check how the other five `/work/*` pages are built so the template you create can be reused by them later. Do not change those pages in this task.
4. Check `vercel.json`, `.vercel/`, `package.json`, git remote and branch. Confirm whether the Vercel CLI is installed and logged in.
5. Write a short plan (files you will add or change, nothing else) and continue. Do not wait for me unless something blocks you.

## Step 1: Hard rules

- **Never use em dashes** (the long dash character) anywhere: copy, code comments, commit messages, meta tags. Use periods, commas, colons or parentheses.
- **Do not invent anything.** No numbers, testimonials, client names, dates, logos or claims that are not in `case-study.md`. If something is missing, leave it out and tell me in the final report.
- **Results are gated.** If the front matter `results` is `null`, render only the "What I'm measuring (default state)" block, with no figures anywhere on the page, including meta and JSON-LD. Only render the "Measured" state if `results` is populated, using exactly those values and the `source_note`.
- The optional beauty gallery renders only if files exist in `/assets/images/creative-strategy/beauty/`. They don't today, so omit it, with no empty container or heading.
- Do not touch any other `/work/*` page, the home page copy, or the existing header, footer, category row or bio block, except the removals listed below.
- Do not commit `_incoming/`. Add it to `.gitignore` if needed, then delete it once the assets are copied.
- Do not push to `main` and do not deploy to production in this task.

## Step 2: Build

**Assets.** Copy the supplied assets to `/assets/images/creative-strategy/` (or the site's equivalent public path), keeping file names. Put the video there too. Keep file sizes as supplied. If the framework has an image pipeline, use it only if it doesn't change the files' dimensions or quality.

**Page.** Edit the existing `/work/creative-strategy` page (or its template) and:

1. Keep: header, category row (Creative Strategy stays the current item), "Work / 05" label, bio block, footer.
2. Replace the H1 "Creative Strategy" area with this order: the "Work / 05" label, then the case-study H1 "Sell the Image, Not the Product", then the bold one-line subtitle, then the meta table (Role, Year, Context, Deliverables, Tools) as a definition list in two columns on desktop and stacked on mobile.
3. Remove the "Sorry, this one's still cooking" notice and the "check back after 15 July" text everywhere.
4. Render the body from `case-study.md` in order, with these specifics:
   - Hero figure right after the meta: `two-worlds-hero.jpg`, full content width up to 1100px, with the alt text from the file. Set explicit `width` and `height` to prevent layout shift.
   - Reading column about 680 to 760px wide, comfortable line height, generous paragraph spacing. Section headings are H2 with the site's heading style.
   - The framework table: a real `<table>` with a header row. Under 640px, turn each row into a stacked card (label, then World A, then World B) with CSS only. Keep it accessible.
   - Proof section media, placed where the MEDIA comment is: the Reel in a `<video>` with `controls`, `playsinline`, `preload="none"`, the poster, no autoplay, max height 70vh, centred, with a caption "30-second Reel, built from code. Works with the sound off." Below it, the 10-slide carousel as a horizontal scroll-snap strip (4:5 slides, about 80vw on mobile and about 320px on desktop, keyboard focusable, with visible focus, `aria-label` "Loadbearing carousel, 10 slides", and the per-slide alt text from the Alt text section). Below that, the five story frames in a smaller row. Use `loading="lazy"` and `decoding="async"` on everything below the hero.
   - "Decisions I'd defend": render the four bold lead-ins as strong text opening each paragraph.
   - "Results": default state only, as described under the hard rules.
   - End CTA: render "Get in touch →" using the **existing** Get in Touch link and button style from the header. Do not add a new email address or new link.
5. Add previous and next navigation at the bottom only if the site already has a pattern for it. Otherwise skip it.
6. Respect `prefers-reduced-motion`. Do not add scroll animations beyond what the site already uses.

**Head and SEO.** Set `<title>` and meta description from the front matter. Add canonical (`https://thaminqola.co.za/work/creative-strategy`), Open Graph and Twitter card tags using `og-creative-strategy.jpg` (absolute URL), `og:type` article, and a small JSON-LD `CreativeWork` block (name, author Thami Nqola, datePublished 2026, image, about "Creative strategy"). If the repo has a sitemap, make sure the URL is in it.

**Home page.** Only if the "Creative Strategy" card on the home page carries a "coming soon" style label or text, remove that label. Change nothing else there.

## Step 3: Verify (do not skip)

1. Run the site locally with the project's dev command.
2. Take full-page screenshots with Playwright at 375, 768, 1280 and 1536 pixel widths. Look at them yourself. Check for: horizontal scroll, clipped text, table overflow, the video poster, the carousel strip, the header and footer intact, headings in the right order.
3. Confirm all images and the video load (no 404s in the network log) and no console errors.
4. Run Lighthouse if available. Targets: performance 90 or higher on mobile, accessibility 95 or higher, SEO 95 or higher. Fix what you reasonably can and report what you can't.
5. Grep the built output and source for: em dashes, the strings "TODO", "[ADD", "cooking", "15 July", and any digit-based result claims in the Results section. All must be absent.
6. Click-check every link on the page, including the category row and Get in Touch.

## Step 4: Ship to preview

1. Create the branch `case-study/creative-strategy`. Commit in small, clear commits (no em dashes in messages). End each commit message with the attribution lines your environment specifies.
2. Push the branch. Get the Vercel preview URL (via the Git integration or `vercel` CLI). Open the preview and repeat the screenshot check at 375 and 1280 on the live preview, not just locally.
3. **Stop here.** Report back with:
   - the preview URL
   - a list of every file added or changed
   - the screenshots
   - Lighthouse scores
   - anything you skipped, any assumption you made, and anything in the "Facts to confirm" list that I still need to answer
4. Only after I reply "ship it", merge to the production branch (or run `vercel --prod`, whichever this project uses), wait for the deploy, and confirm https://thaminqola.co.za/work/creative-strategy returns 200 with the new content. Then report the final URL.

## If something blocks you

If the Vercel CLI isn't logged in, the framework makes the template change risky, or any asset is missing, do everything you can up to that point, then tell me exactly what's blocked and what you need from me. Don't work around a block by editing unrelated files.
