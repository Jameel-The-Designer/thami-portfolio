# Graph Report - thami-portfolio  (2026-07-22)

## Corpus Check
- 6 files · ~3,322,965 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 39 nodes · 38 edges · 8 communities (7 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c68ff932`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Session Notes — thami-portfolio /work Route Build
- Work Page Copy Fill
- work.js
- `work/ai-ads-marketing.html`
- vercel.json
- `work/content-creation.html`
- `work/brand-development.html`

## God Nodes (most connected - your core abstractions)
1. `Work Page Copy Fill` - 9 edges
2. `Session Notes — thami-portfolio /work Route Build` - 7 edges
3. ``work/ai-ads-marketing.html`` - 5 edges
4. `openLightbox()` - 3 edges
5. `loadImage()` - 3 edges
6. `go()` - 3 edges
7. `syncChevrons()` - 3 edges
8. `Files Changed` - 3 edges
9. ``work/brand-development.html`` - 3 edges
10. ``work/content-creation.html`` - 3 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (8 total, 1 thin omitted)

### Community 0 - "Session Notes — thami-portfolio /work Route Build"
Cohesion: 0.20
Nodes (9): Architecture Decisions, Deployment, Files Changed, Known Issue — Wrong Project Mid-Session, Modified, New Files, Session Notes — thami-portfolio /work Route Build, Still Placeholder (+1 more)

### Community 1 - "Work Page Copy Fill"
Cohesion: 0.25
Nodes (7): Instructions for Claude Code, Ntity Collective (Campaign Creative), Open item, `work/creative-direction.html`, `work/creative-strategy.html`, Work Page Copy Fill, `work/web-development.html`

### Community 2 - "work.js"
Cohesion: 0.60
Nodes (4): go(), loadImage(), openLightbox(), syncChevrons()

### Community 3 - "`work/ai-ads-marketing.html`"
Cohesion: 0.40
Nodes (5): Aesop, Cadence, Frozy, SevenLyx, `work/ai-ads-marketing.html`

### Community 5 - "`work/content-creation.html`"
Cohesion: 0.67
Nodes (3): Beauty Enhanced (Content System), Freckle Eyewear (Content Creation), `work/content-creation.html`

### Community 6 - "`work/brand-development.html`"
Cohesion: 0.67
Nodes (3): Masha Ramohlale (Personal Brand), Ntity Collective (Brand Identity), `work/brand-development.html`

## Knowledge Gaps
- **22 isolated node(s):** `cleanUrls`, `trailingSlash`, `What Was Built`, `Modified`, `New Files` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Work Page Copy Fill` connect `Work Page Copy Fill` to ``work/ai-ads-marketing.html``, ``work/content-creation.html``, ``work/brand-development.html``?**
  _High betweenness centrality (0.193) - this node is a cross-community bridge._
- **Why does ``work/ai-ads-marketing.html`` connect ``work/ai-ads-marketing.html`` to `Work Page Copy Fill`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **What connects `cleanUrls`, `trailingSlash`, `What Was Built` to the rest of the system?**
  _22 weakly-connected nodes found - possible documentation gaps or missing edges._