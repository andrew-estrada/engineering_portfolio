# 0001: Rebuild the site with Eleventy

- **Date:** 2026-12-07
- **Status:** Accepted

## Context
The live site is a Nicepage export: hand-built HTML per page, ~1.9 MB of builder CSS/JS, and adding a project means copying and editing generated markup.

## Decision
Rebuild as a static Eleventy (11ty) site on branch `eleventy-ui-refresh`, started fresh from `main`. The older `dev_eleventy` branch is not used. Each project is one Markdown file with front matter; shared layouts hold header, footer and styles. Deploy to GitHub Pages.

## Consequences
- Adding a project = adding one Markdown file and its images.
- No client-side framework; output is plain HTML/CSS with a little vanilla JS.
- Old URLs need redirect stubs (see `docs/information-architecture.md` §6).
