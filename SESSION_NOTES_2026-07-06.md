# Session Notes — thami-portfolio /work Route Build
**Date:** 6 July 2026
**Project:** thami-portfolio-one.vercel.app
**Repo:** Jameel-The-Designer/nental-workspace (`Web Dev Projects/thami-portfolio/`)

---

## What Was Built

Full `/work` route system on the portfolio — 6 category pages with navigation, project cards, and two special-case layouts.

---

## Files Changed

### Modified
| File | Change |
|---|---|
| `css/style.css` | Tokens updated (Fraunces + DM Sans, accent `#C0392B` vermillion). Large CSS block added: category strip, page header, project card accordion, cooking card, webdev toggle list, responsive rules. |
| `index.html` | Google Fonts updated to Fraunces + DM Sans. Entire bento grid replaced with 6 dark category cards linking to `/work/[slug]`. |
| `vercel.json` | Changed from catch-all rewrite to `{ "cleanUrls": true, "trailingSlash": false }` — required so Vercel serves `work/*.html` at clean URLs. |

### New Files
| File | Description |
|---|---|
| `js/work.js` | Accordion toggle (scrollHeight-based max-height) + webdev show/hide toggle |
| `work/ai-ads-marketing.html` | Work / 01. Projects: Freckle Eyewear (Paid Social), Financial Services placeholder. Strip: Web Dev ← → Brand Development |
| `work/brand-development.html` | Work / 02. Projects: Ntity Collective (Brand Identity), Masha Ramohlala (Personal Brand). Strip: AI Ads ← → Content Creation |
| `work/content-creation.html` | Work / 03. Projects: Beauty Enhanced (Content System), Masha Ramohlala (Social Content). Strip: Brand Dev ← → Creative Direction |
| `work/creative-direction.html` | Work / 04. Projects: Ntity Collective (Campaign Creative), Freckle Eyewear (Photography Direction). Strip: Content Creation ← → Creative Strategy |
| `work/creative-strategy.html` | Work / 05. Special: cooking card with SVG pot illustration. Copy: "Sorry, this one's still cooking. Check back after 15 July." Strip: Creative Direction ← → Web Development |
| `work/web-development.html` | Work / 06. Special: show/hide toggle list. 4 clients all tagged [PENDING APPROVAL]. Strip: Creative Strategy ← → AI Ads (circular wrap) |

---

## Architecture Decisions

**Category navigation strip** — sticky bar below navbar on every work page. Prev/next chevrons. Circular: Web Development wraps forward to AI Ads / Marketing; AI Ads wraps back to Web Development.

**Project card accordion** — vanilla JS `scrollHeight` → `max-height` approach. No height pre-calculation needed. `+` / `−` icon toggle. All detail sections (Brand/Business, Work Produced, Approach, Key Decisions, Process) are placeholder-ready.

**vercel.json cleanUrls** — the original config had a catch-all rewrite `/(.*) → index.html` which would have swallowed all `/work/*` requests. Replaced with `cleanUrls: true` so Vercel natively serves `work/ai-ads-marketing.html` at `/work/ai-ads-marketing`.

**Nav links on work pages** — all homepage anchor links prefixed with `/` (e.g. `/#work`, `/#about`) so they navigate home + scroll to section rather than 404ing.

**Bento grid** — 6 cards, dark bg, large translucent category number as background element, hover overlay, label pill. Two cards use `.bento__item--large` (AI Ads, Creative Direction) for visual hierarchy.

---

## Deployment

Git auto-deploy is **not** connected on this project. Vercel does not watch the GitHub repo for push triggers. Every deploy requires:

```bash
cd "C:/Users/tnqol/Nental/Web Dev Projects/thami-portfolio"
vercel deploy --prod --yes
```

Deployed manually at end of session. Live at: `thami-portfolio-one.vercel.app`

---

## Still Placeholder

Every project card detail section is `[PLACEHOLDER]`. Content to fill in once clients approve case study copy:

| Client | Pages |
|---|---|
| Freckle Eyewear | AI Ads, Creative Direction |
| Ntity Collective | Brand Development, Creative Direction |
| Masha Ramohlala | Brand Development, Content Creation |
| Beauty Enhanced | Content Creation |
| Financial Services client | AI Ads (client name also TBC) |

Web Development page: all 4 entries tagged `[PENDING APPROVAL]` — reveal individually as approvals come in.

Creative Strategy: cooking card stays until 15 July, then swap in real project cards.

---

## Known Issue — Wrong Project Mid-Session

Early in the session, Stages 1–5 were accidentally executed on `Projects/Portfolio-OS/05_Dev` (a React/Vite app connected to the `90-days-os` Vercel project). Caught when Vercel config check showed the wrong project ID. All work was restarted from scratch on the correct codebase. The `90-days-os` project was not modified and is pending deletion per Thami's instruction.
