# 0003: Design skill stack for Claude sessions

- **Date:** 2026-12-07
- **Status:** Accepted

## Decision
Vendored into `.claude/skills/` (read in full before adding):
- **impeccable** (pbakaus/impeccable @ 2c8eadf, Apache-2.0): design direction, `critique`, `audit`, `polish`, `detect`. Telemetry off in `.impeccable/config.json`; the auto-run edit hook is **not** installed. Run `DO_NOT_TRACK=1 .claude/skills/impeccable/scripts/impeccable detect --json <files>` manually.
- **unslop-anything** (erkamyaman/unslop-anything @ 88363dd, MIT): second reviewer for generic "AI-made" UI. Detector: `node .claude/skills/unslop-anything/scripts/detect.js <dir> --platform web --json`. Hook not installed.

Evaluated and skipped:
- **taste-skill** (Leonxlnx): aimed at company sites; bans scroll reveals Andrew asked for. Borrowed only its render check at 390 / 768 / 1024 / 1440 px.
- **superpowers** (obra): general dev process with a SessionStart hook on every session; no design content; overlaps existing planning/verification skills.

## Consequences
Every UI change is screenshotted at four widths and run through both detectors plus an accessibility check before it is shown or merged.
