# Information architecture

Status: **draft for Andrew's review (Gate 1)**. Once approved, this file is the source of truth for page structure. Change it here first, then in templates.

## 1. Audience and thesis

| Audience | Expertise | Arrives from | Needs in the first 30 s |
|---|---|---|---|
| Recruiters, talent partners (**primary**) | Knows a little | LinkedIn, application, résumé link; often on a phone | Role fit, proof it's real, résumé, a way to contact |
| Hiring managers, engineers (secondary) | Knows a lot | Interview loop, referral | Process, analysis, trade-offs, the physical result |

**Decision:** Home and Work are pitched low-to-medium for recruiters. Case studies are the **expert wing**, on the same site, one click from every card.

**Thesis (one sentence):** *Andrew Estrada is a mechanical engineer who takes parts from CAD and analysis to the machine shop floor, proven on a Formula SAE car he co-founded the team for, a NASA Student Launch rocket, and two manufacturing internships.*

## 2. Key messages and where each lives

Every key message must be visible at **heading or card level** on Home, not only in body text.

| # | Message | Home placement | Full story lives on |
|---|---|---|---|
| 1 | **Design through manufacture**: he designs parts and machines them himself | Hero subtitle + Featured project section title | FSAE case study |
| 2 | **Co-founded NAU Formula SAE**; front suspension lead and team test engineer | Featured project + Experience timeline entry | FSAE case study |
| 3 | **Industry experience**: Parker Meggitt (manufacturing eng. intern), Accu-Glass (engineering intern) | Selected-work cards tagged *Internship* + Experience timeline | Their case studies |
| 4 | **Toolset**: SolidWorks, ANSYS, MATLAB, Mastercam, Haas CNC, GD&T, Lean/6S | Skills section (3 groups) + tool tags on cards | Résumé |
| 5 | **Résumé and contact in one tap** | Hero buttons + nav Contact button + closing Contact section | Résumé page |

**Vocabulary (use these words everywhere):** *design through manufacture*, *case study*, *Work* (not "Projects" in nav), *Internship* / *Team project* tags, tool names spelled as on the résumé.

## 3. Navigation

`Andrew Estrada` (home) · **Work** · **About** · **Résumé** · [**Contact**] (button, opens email/anchor)

Four labels stay visible on phones (no hamburger menu). Footer repeats nav + email, LinkedIn, résumé PDF.

## 4. Page inventory

| Page | URL | One job | Next step (CTA) |
|---|---|---|---|
| Home | `/` | In 30 s: who, what role, strongest proof, résumé or contact | Open FSAE case study · Download résumé · Email |
| Work | `/work/` | Show every project and internship at a glance; grows by adding Markdown files | Open a case study |
| Case study | `/work/<slug>/` | Let an engineer judge depth on one project | Next case study · Contact |
| Résumé | `/resume/` | Scannable HTML résumé, readable by people and AI | Download PDF · Contact |
| About | `/about/` | The person behind the work: story, interests, photo | Contact · LinkedIn |

### Home, section order (heading-only read must tell the story)
1. **Hero:** name; "Mechanical & Manufacturing Engineer"; thesis line; buttons *Download résumé* and *Get in touch*; portrait.
2. **Featured: FSAE front pushrod suspension.** "Designed, simulated and machined." Three-step strip: CAD/geometry → ANSYS → machined rocker. CTA *Read the case study*.
3. **Selected work:** 4 cards (FSAE, NASA Student Launch, Parker Meggitt, Accu-Glass). Each: photo, type tag, title, one-line role, 3 tool tags.
4. **Experience:** timeline, newest first (dates from résumé).
5. **Skills:** Design & CAD · Analysis & test · Manufacturing.
6. **About (short):** two sentences + link to About.
7. **Contact:** email, LinkedIn, résumé PDF.

### Case-study template (same for every project)
1. Title + one-line summary + hero image
2. **Summary bar:** Role · Team/Company · Dates · Tools · Outcome
3. Problem & goals
4. Process (design decisions, iterations)
5. Analysis / testing
6. Manufacturing / implementation
7. Results
8. What I'd do next
9. Next case study · Contact

Sections with no real content are omitted, never padded.

## 5. Content per project (facts from the current site and résumé)

| Slug | Title | Type | Role | Dates | Tools | Best images |
|---|---|---|---|---|---|---|
| `fsae-front-suspension` | FSAE front pushrod suspension | Team project | Front suspension lead, test engineer, co-founder | Apr 2023 – May 2024 | SolidWorks, Lotus Shark, MATLAB, ANSYS, Mastercam, Haas CNC | `IMG_9897.jpg`, `IMG_9723.jpg`, `image1-3.png` (FEA), `image4-5.png` (motion ratio), `image6.png`, `IMG_5715/5716/5824` (machining), `car.jpg`, `IMG_1144.jpg` |
| `nasa-student-launch` | NASA Student Launch: avionics & GPS | Team project | GPS subsystem, avionics integration, safety officer | Sept 2022 – Apr 2023 | OpenRocket, Featherweight GPS/Raven | `IMG_6985.JPG`, `IMG_7074.JPG`, `IMG_7024/7044/7057`, `IMG_6955.JPG`, `Image11/12.png` (avionics bay CAD) |
| `parker-meggitt` | Parker Meggitt: pressure-gauge test fixture | Internship | Manufacturing engineering intern | July – Aug 2023 | SolidWorks, Lean, RCA | **Gap:** only stock photos today |
| `accu-glass` | Accu-Glass: precision vacuum components | Internship | Engineering intern | May – Aug 2022 | Haas CNC, SolidWorks, metrology | `accuglass2.jpg` (product); **gap:** no shop photos |

Images to drop or label as stock: `Products_*.jpg`, `Understanding-Pressure-Gauges.jpeg`, `1.1-Precision-in-Motion*.jpeg`, `city*.jpg`, `d4caef…jpg`, vector illustrations, social icons (replaced with inline SVG), employer logos (shown only as plain text names).

## 6. URL migration (GitHub Pages: meta-refresh stub + canonical)

| Old | New |
|---|---|
| `/index.html`, `/Home.html` | `/` |
| `/Projects.html` | `/work/` |
| `/Resume.html` | `/resume/` |
| `/About-Me.html` | `/about/` |
| `/Engineering-Projects/FSAE.html` | `/work/fsae-front-suspension/` |
| `/Engineering-Projects/Student-Launch.html` | `/work/nasa-student-launch/` |
| `/Engineering-Projects/Parker-Meggitt.html` | `/work/parker-meggitt/` |
| `/Engineering-Projects/AccuGlass.html` | `/work/accu-glass/` |
| `/files/AndrewEstradasResumewebsite.pdf` | unchanged (linked externally) |

## 7. Open questions for Andrew (Gate 1)

1. Measurable outcomes we can state truthfully (e.g. rocker weight, wheel travel achieved, competition result, fixture throughput, launch altitude reached)?
2. Photos of the Parker Meggitt fixture or Accu-Glass parts you're allowed to show? (If not, those cards use a clean text/diagram treatment, not stock photos.)
3. Include the NAU digital-marketing role (web, SEO, Python) and Eagle Scout project? Proposed: both in Experience on Résumé/Home timeline, no case study.
4. Location and relocation preference to show (e.g. "Based in Southern California, open to relocation")?
5. How is andrewgestrada.com hosted today (GitHub Pages, Nicepage hosting, other)?
