# CLAUDE.md

Andrew Estrada's mechanical-engineering portfolio. Goal: land a full-time engineering job. Read `PRODUCT.md` (who it's for, what's true) and `docs/information-architecture.md` (page structure) before changing content or layout.

## Git commits

- Do not add a `Co-Authored-By` trailer (or any other co-author/co-signer line) to commit messages. Commits should list only me as the author.
- Work on branch `eleventy-ui-refresh` unless told otherwise. No pull requests unless asked.

## Current state (2026-12-07)

- `main` / root `*.html`: the live Nicepage site (legacy, being replaced).
- Redesign in progress: information architecture draft → design mockups in `mockups/` → Eleventy build. Status lives in `CHANGELOG.md`.

## Repo map

| Path | What |
|---|---|
| `PRODUCT.md` | Product truth: audience, positioning, evidence, what must not be fabricated |
| `DESIGN.md` | Design system (written after a mockup direction is chosen) |
| `docs/information-architecture.md` | Page jobs, section order, key messages, URL map |
| `docs/decisions/` | Short decision records (why Eleventy, GA4, skill stack) |
| `CHANGELOG.md` | Every user-visible change, newest first |
| `mockups/` | Static HTML design directions for review (not deployed) |
| `images/`, `files/` | Photos/figures and résumé PDFs |
| `.claude/skills/` | Vendored design skills: `impeccable`, `unslop-anything` |

## Rules

- Never invent metrics, dates, results, testimonials or quotes. Facts come from the résumé PDF (`files/AndrewEstradasResumewebsite.pdf`), the existing pages, or Andrew. Unknowns are listed as open questions.
- Stock images (see `docs/information-architecture.md` §5) are never presented as Andrew's work.
- Structure changes go into `docs/information-architecture.md` first, then templates.
- Record notable changes in `CHANGELOG.md` and significant choices in `docs/decisions/`.
- Analytics (GA4) loads only in production builds.

## Quality gate for any UI change

1. Screenshot at 390, 768, 1024 and 1440 px (Playwright; Chromium is preinstalled) and review them.
2. `DO_NOT_TRACK=1 .claude/skills/impeccable/scripts/impeccable detect --json <files>`
3. `node .claude/skills/unslop-anything/scripts/detect.js <dir> --platform web --json`
4. WCAG 2.2 AA: contrast, visible focus, 44 px targets, alt text; works with reduced motion and without JS.
