# 0002: Visitor analytics with Google Analytics 4

- **Date:** 2026-12-07
- **Status:** Accepted (implementation pending the Measurement ID)

## Context
Andrew wants to see who visits: which pages, where visitors come from (LinkedIn, Google, job portals), location, device and engagement. No analytics tool identifies individual people.

## Decision
Use Google Analytics 4 (Andrew's choice over GoatCounter and Cloudflare Web Analytics).
- Load gtag only in production builds (`ELEVENTY_ENV=production`), never in mockups or local dev.
- Track key events: `resume_download`, `email_click`, `linkedin_click`, `project_view`, outbound link clicks.
- Short privacy note in the footer.

## Consequences
- Needs Andrew's GA4 Measurement ID (`G-…`) before launch.
- GA4 sets cookies; if EU traffic becomes relevant, add Consent Mode and a banner.
