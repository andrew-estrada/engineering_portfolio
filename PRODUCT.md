# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Eleventy (11ty) static site, plain HTML/CSS with minimal vanilla JS, deployed to GitHub Pages. Confirmed by Andrew (2026-12-07): start fresh from `main`, not from the older `dev_eleventy` branch. Design is approved through static HTML mockups in `mockups/` before the Eleventy build.

## Users

- **Primary: recruiters and talent partners** screening mechanical-engineering candidates. They arrive from LinkedIn, a job application or a résumé link, usually on a phone, and decide in about 30 seconds whether Andrew is worth a closer look. Their job: confirm role fit, see proof, get the résumé or a way to contact him.
- **Secondary: hiring managers and engineers** evaluating technical depth before or after an interview. They read case studies end to end and look for process, analysis, trade-offs and the physical result.

## Product Purpose

A personal engineering portfolio whose single goal is to **land Andrew a full-time engineering job**. Success is a recruiter or hiring manager downloading the résumé, emailing him, or opening his LinkedIn after seeing his work. The site must also be easy for Andrew to update: adding a project is one Markdown file.

## Positioning

Andrew designs parts **and** makes them, and supports production builds (CNC, fixturing, process documentation) with aerospace internship experience. He takes a component from CAD, hand calculations and FEA through CAM and CNC machining himself (the FSAE rocker arm: designed, simulated in ANSYS, programmed and machined by him). He is open to **design engineering and manufacturing engineering** roles; this design-through-manufacture span is the claim to lead with.

## Operating Context

- Visitors open the site from LinkedIn, email signatures, applications and résumé QR/links; phone and desktop are both first-class.
- Engineers judge credibility from real artifacts: CAD renders, FEA plots, before/after geometry, machined parts, drawings.
- AI assistants (ChatGPT, Claude, Perplexity) may be asked about him, so the site must be machine-readable (llms.txt, Markdown copies, JSON-LD).

## Capabilities and Constraints

- Pages: Home, Work index, case studies (one per project), Résumé (HTML + PDF), About. Structure is defined in `docs/information-architecture.md`.
- Visitor analytics with **Google Analytics 4** (Andrew's choice). Production builds only; needs his Measurement ID (open).
- Hosting: GitHub Pages from this repo. Old Nicepage URLs must redirect to the new ones.
- Current résumé: Andrew's December 2026 upload (one page; not yet in the repo because it includes his phone number). Its headline summary: *Mechanical/Manufacturing Engineer supporting production builds through CNC machining, fixturing, and process documentation. Aerospace internship experience and end-to-end Formula SAE hardware development (design, FEA, CNC, testing).* Older PDF in `files/`.
- Known from the résumé: domain andrewgestrada.com, LinkedIn linkedin.com/in/andrew-estrada2024, B.S. Mechanical Engineering, Northern Arizona University (Aug 2020 – May 2024), role dates (see `docs/information-architecture.md`).
- Open decisions: how andrewgestrada.com is hosted today, location/relocation preference, measurable outcomes per project, whether the NAU digital-marketing role and Eagle Scout project appear on the site.

## Brand Commitments

- Name: **Andrew Estrada**, Mechanical / Manufacturing Engineer (résumé headline). Contact email shown on the current site: andrewgestrada@gmail.com.
- Voice: first person, plain, confident, specific. No hype words, no invented metrics.
- No existing logo or visual identity to preserve; the Nicepage look is an anti-reference for the redesign.
- Motion: subtle and polished (Andrew's choice). Never distracting; off under reduced motion.

## Evidence on Hand

- FSAE front pushrod drawing package (Andrew's December 2026 upload, ten SolidWorks sheets SUSP-FP1 to FP9; PDF not committed). Facts from it: rocker SUSP-FP2 in 6061-T6, 4.21 in long, 0.40 in thick, Ø0.70 and Ø0.40 bores counterbored for bearings, countersunk Ø0.27 centre hole, three lightening pockets; pushrod inserts in 1020 steel with 1/4-28 right- and left-hand threads. Sheets 2 and 3 are exported to `mockups/assets/img/fsae-rocker-{assembly,part}-drawing.webp`.
- Text: `index.html`, `About-Me.html`, `Engineering-Projects/{FSAE,Student-Launch,Parker-Meggitt,AccuGlass}.html`.
- Résumé: `files/AndrewEstradasResumewebsite.pdf` (+ phone and legacy variants), `images/resume.jpg`.
- Photos and figures: `images/` (FSAE rocker geometry before/after, ANSYS stress, factor of safety and life plots, machining photos, rocket photos, internship photos, portrait `portraitedit.jpg`). Several are stock images (fire-extinguisher bottles, CNC stock photo, speech-bubble vector) and must be labelled or replaced, never passed off as his work.
- **Absent, do not fabricate:** testimonials, quantified results (weight saved, cycle time, competition placing), employer logos used as endorsements, dates not yet confirmed.

## Product Principles

1. Proof over adjectives: every claim sits next to the artifact that shows it.
2. Recruiter first, engineer second: summary up front, depth one click away.
3. Design-through-manufacture is the throughline on every page.
4. Easy to grow: one project, one Markdown file, no hand-built pages.
5. Fast and accessible on a phone over cellular.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, visible focus, 44 px tap targets, alt text for every technical figure, full function with reduced motion and without JavaScript.
