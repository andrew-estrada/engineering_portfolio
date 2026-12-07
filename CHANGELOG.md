# Changelog

All notable changes to this site are recorded here. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Newest first.

## [Unreleased]

### Changed
- `mockups/anodized/`: the hero rocker and the toolpath now use the real outline, pockets, bores and dimensions (4.21 in, 2.07 in, Ø0.70, Ø0.40) of the rocker drawing SUSP-FP2. The FSAE case study shows sheets 2 and 3 of the ten-sheet drawing package as FIG 4.1 and 4.2.
- `mockups/assets/mockup.js`: the page-load animation now waits two frames so its transitions actually run.
- `PRODUCT.md` and `docs/information-architecture.md`: Gate 1 approved; facts updated from the current résumé (dates, NAU Digital Media Coordinator role, Eagle Scout project); NAU web and Eagle Scout get their own case-study pages.

### Added
- `mockups/anodized/`: fourth direction, **Anodized**: the Drawing sheet with one anodize color per project, a blueprint dark mode with a header switch, a self-drawing rocker illustration, a scroll-driven toolpath, project line drawings and tool icons. Comparison page updated to four options.
- `mockups/`: three static design directions for review (Gate 2), each with a home page and the FSAE case study: **Catalog** (clean, light), **Machined** (dark, anodized), **Drawing** (engineering drawing sheet). Shared scroll-reveal script that switches off under reduced motion; fonts self-hosted; photos converted to WebP. Stock photos are labelled; no metrics invented. Not deployed.
- `CLAUDE.md`: working rules for AI coding agents (no co-author lines in commits, repo map, workflow).
- `PRODUCT.md`: audience, purpose, positioning and evidence for the portfolio.
- `docs/information-architecture.md`: audience, thesis, key-message map, page jobs, case-study template, URL migration map (draft for review).
- `docs/decisions/`: records for Eleventy (0001), GA4 analytics (0002) and the design skill stack (0003).
- `.claude/skills/impeccable` and `.claude/skills/unslop-anything`: vendored design-review skills, telemetry off.
