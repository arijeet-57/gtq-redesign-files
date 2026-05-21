# GTQ Defence Systems — Redesign Context File

> **Purpose:** Feed this file to an AI assistant (Lovable, v0, Cursor, Claude Code, etc.) as the source-of-truth brief when rebuilding `gtqdefencesystems.com` from scratch.

---

## 0. Provenance & Confidence Legend

The live site at `https://gtqdefencesystems.com/` is a fully client-rendered React SPA built with **Lovable** (project ID `08059668-66c6-4c72-b133-ae406502dd9a`). The served HTML is only a metadata shell + `<div id="root">`; the actual content is mounted by JavaScript at runtime.

Everything in this document is tagged so a redesigner knows what to trust vs. verify:

- `[CONFIRMED]` — extracted verbatim from the served HTML (meta tags, OG tags, Lovable badge).
- `[INFERRED]` — a well-grounded best-guess based on (a) category conventions for indigenous Indian defence-robotics startups (iDEX/DRDO/DefExpo ecosystem), (b) the product narrative implied by the meta description, and (c) standard SPA route patterns. **Verify before committing to copy.**
- `[OPEN]` — explicitly unknown; the redesigner or stakeholder must supply.

---

## 1. Brand Snapshot

| Field | Value | Source |
|---|---|---|
| Legal name | GTQ Defence Systems Pvt. Ltd. | `[CONFIRMED]` (meta-author) |
| Primary domain | `gtqdefencesystems.com` | `[CONFIRMED]` |
| Canonical / alt domain | `www.genesistq.com` (currently 404 — likely future migration) | `[CONFIRMED]` (canonical tag) |
| Tagline | **Build to Protect** | `[CONFIRMED]` (title tag) |
| Product brand | **Mbotics** | `[CONFIRMED]` (title + meta) |
| Country of origin | India | `[CONFIRMED]` ("Indigenous defence tech from India") |
| Sector | Defence technology / robotics / mixed-reality (MR) | `[CONFIRMED]` |
| Founded | `[OPEN]` |  |
| HQ city | `[OPEN]` — likely a defence-corridor city (Bengaluru / Hyderabad / Pune / Chennai) `[INFERRED]` |  |
| Team size | `[OPEN]` |  |
| Funding stage | `[OPEN]` — pattern suggests pre-seed/seed iDEX-track startup `[INFERRED]` |  |

---

## 2. One-Line Positioning

> **GTQ Defence Systems builds Mbotics — MR + robotics humanoid platforms that safeguard soldiers and workers in hostile and hazardous environments. Indigenous defence tech from India.** `[CONFIRMED]`

### What this sentence tells us (parsed)

1. **Product category:** Humanoid robotic platforms (legged or torso-on-mobile-base, not drones).
2. **Differentiator:** "MR + robotics" — Mixed Reality is fused with the robot. This implies an **operator-in-the-loop teleop / tele-presence model** where a human pilots or supervises the robot via an MR headset rather than the robot being fully autonomous. This is the *signature* of the brand.
3. **Use case:** Putting a machine into a hostile/hazardous space *so a human doesn't have to be there*. "Build to Protect" reinforces this — the robot is the shield.
4. **Buyer profile:** Two parallel verticals — **defence (soldiers)** and **industrial safety (workers in hazardous environments)**. The IA must serve both.
5. **National angle:** "Indigenous" + "from India" — this is **Atmanirbhar Bharat / Make-in-India / iDEX-aligned** messaging. Tricolour or restrained nationalism is on-brand.

---

## 3. Audience & Buyers `[INFERRED]`

| Persona | Goal on site | What they need to see |
|---|---|---|
| **MoD / Service HQ procurement officer** (Army, CAPF, NSG) | Decide whether to invite GTQ to a trial / RFI | Capability brief, TRL level, indigenous content %, iDEX/DRDO affiliations, contact for procurement |
| **iDEX / DRDO programme manager** | Evaluate fit for a challenge | Tech depth, team credentials, prototype status |
| **VC / defence-tech investor** | Assess thesis fit | Founder story, traction, market sizing, moat (MR + robotics fusion) |
| **Strategic partner** (systems integrator, OEM) | Explore OEM/JV opportunity | Tech specs, integration story, contact |
| **Recruit / engineer** | Apply | Mission, culture, open roles |
| **Journalist / analyst** | Source a story | Press kit, founder bio, demo video |

---

## 4. Information Architecture (Routes)

The current SPA likely uses **React Router** with these routes. The list is `[INFERRED]` from category convention — confirm by clicking through the live site:

```
/                       → Home / landing
/about                  → Company story, mission, leadership
/mbotics                → Product platform overview (the hero product)
/technology             → The "MR + robotics" stack deep-dive
/applications           → Use cases (split: Defence | Industrial Safety)
/news        (or /media)→ Press, blog, demo videos
/careers                → Open roles
/contact                → Form + addresses + procurement enquiry
404                     → Not found
```

A minimal viable rebuild can collapse everything into a single-page scroll site with these as anchor sections, then graduate to real routes once content depth justifies it.

---

## 5. Page-by-Page Content Brief

> Each page below specifies: **purpose → sections → suggested copy direction → CTAs**. Copy snippets are starter drafts in the established voice — substitute or refine.

### 5.1 `/` — Home `[INFERRED structure, CONFIRMED tagline]`

**Purpose:** In 5 seconds, communicate: what GTQ builds, who it protects, and that it is Indian-built.

**Sections (top → bottom):**

1. **Hero**
   - Eyebrow: `INDIGENOUS DEFENCE TECH · INDIA`
   - H1: **Build to Protect.** `[CONFIRMED tagline]`
   - Sub: *Mbotics — MR + robotics humanoid platforms that step into hostile and hazardous environments so soldiers and workers don't have to.*
   - Primary CTA: `Request a Briefing` → contact form
   - Secondary CTA: `See Mbotics in action` → scrolls to demo / opens video
   - Visual: Mbotics platform render or live footage; consider an MR-overlay treatment (operator POV reticles, depth grid) to communicate the MR layer instantly.

2. **The Problem We Solve** (3 short stat cards)
   - Soldiers lost / injured in CQB, tunnel-clearance, IED contexts
   - Workers exposed to NBC / confined-space / fire incidents
   - Per-incident cost of human casualty vs robotic loss
   - `[OPEN]` — substitute real, sourced figures.

3. **Meet Mbotics** — short product card grid (or single hero card if there's one variant). Each card: name, image, one-line capability, "Explore →" link.

4. **What makes us different — MR + Robotics**
   - 3-column: *See further* (MR sensor fusion overlays) · *Decide faster* (operator-in-the-loop) · *Stay protected* (operator is kilometres away).

5. **Where Mbotics works** — two-tile section: **Defence** | **Industrial Safety**, each linking into `/applications`.

6. **Built in India** — short bar with iDEX / DRDO / Make-in-India logos if affiliated `[OPEN — verify affiliations before showing logos]`; a "Designed, engineered and assembled in India" line.

7. **Backed by / In the news** — logo strip (investors, accelerators, publications) `[OPEN]`.

8. **CTA band** — "Operating in a hazardous environment? Let's talk." → contact.

9. **Footer** (see §5.9).

### 5.2 `/about` — Company `[INFERRED]`

- **Origin story** — what convinced the founders that MR + robotics was the right wedge. Personal stake (a family member in uniform, a workplace incident) is the strongest narrative shape for defence-tech in India.
- **Mission statement** — one paragraph, ends on "Build to Protect."
- **Leadership** — founder cards: photo, name, role, one-sentence bio, LinkedIn. `[OPEN]`
- **Advisors / board** — if any. `[OPEN]`
- **Values** — 3–5 short principles. Suggested: *Soldier-first*, *Indigenous by design*, *Field-proof or it doesn't ship*, *Human-in-the-loop, always*.
- **Timeline** — milestones (incorporation, first prototype, demonstrations, contracts). `[OPEN]`

### 5.3 `/mbotics` — Product `[INFERRED]`

The flagship page. Treat it like an Apple product page; restraint and precision, not feature dumps.

- **Hero shot** of the platform with a single spec line (height, payload, runtime).
- **Capability pillars** (4–6): mobility, perception, manipulation, communications, MR-teleop, autonomy.
- **MR Operator Console** — sub-section showing the headset/UI experience. This is the brand's most photogenic asset; lead with it.
- **Spec table** — physical, electrical, sensor, comms, environmental (IP rating, MIL-STD compliance), operating temperature, runtime. `[OPEN]` — confirm with engineering before publishing.
- **Variants / configurations** — if multiple Mbotics variants exist (e.g., recon, EOD, logistics). `[OPEN]`
- **Video / GIF strip** — demos in field-realistic settings.
- **CTA:** `Request technical brief` (gated; collects buyer affiliation).

### 5.4 `/technology` — The MR + Robotics Stack `[INFERRED]`

Distinct from `/mbotics` — this is where engineers and journalists drill into *how*.

- **The stack diagram** — robot hardware → onboard compute → comms link → MR operator console. Make it visual.
- **Perception** — sensor suite (LiDAR, thermal, multispectral, depth), fusion approach.
- **Mixed-reality teleop** — what the operator sees, how latency is handled, how multiple operators hand off.
- **Autonomy modes** — fully teleop, shared autonomy, supervised autonomy.
- **Safety & assurance** — fail-safe behaviours, comms-loss protocol, human-in-the-loop guarantees.
- **Indigenisation note** — % indigenous content, list of Indian suppliers `[OPEN]`.

### 5.5 `/applications` — Use Cases `[INFERRED]`

Tabbed or two-column page splitting **Defence** and **Industrial Safety**.

**Defence** (cards):
- Counter-terror / CQB room-clearance
- Tunnel & cave reconnaissance
- IED / EOD approach and disposal
- Perimeter and patrol
- CBRN reconnaissance
- Casualty evacuation assist

**Industrial Safety** (cards):
- Confined-space inspection (refineries, pipelines, storage tanks)
- Hazardous material handling
- Post-incident assessment (fire, chemical spill)
- High-radiation environments (nuclear, medical)
- Mine inspection

Each card: 2-line problem statement, the Mbotics capability that solves it, one supporting image.

### 5.6 `/news` (or `/media`) `[INFERRED]`

Mixed feed: press mentions, blog posts, demo reels, event appearances (DefExpo, Aero India). If you have less than 6 items, fold this into `/about` as a "Recent" strip and skip the page.

### 5.7 `/careers` `[INFERRED]`

- Mission framing — "we're building the technology that brings them home."
- Open roles list (link out to Lever / Greenhouse / email).
- What it's like to work here — 3 photos + 3 short paragraphs.
- Note: defence employment can require Indian citizenship and security clearance — state it explicitly.

### 5.8 `/contact` `[INFERRED]`

Multi-channel because the personas are different:

- **General enquiry** — name, email, organisation, message.
- **Procurement / MoD** — separate form / clearly-marked email (e.g., `procurement@`).
- **Partnerships** — separate form / email.
- **Press** — direct email.
- **Office address** — street, city, pincode `[OPEN]`.
- **Map embed** — optional.

### 5.9 Global — Header & Footer

**Header**
- Left: GTQ wordmark + small tricolour accent (subtle).
- Centre/right: nav (`Mbotics`, `Technology`, `Applications`, `About`, `News`, `Careers`).
- Right: pill CTA `Request a Briefing`.
- Behaviour: transparent over hero, solid charcoal/navy on scroll.

**Footer**
- 4 columns: Company / Product / Resources / Legal.
- Newsletter signup (optional — "Defence-tech briefings, occasional.")
- Address + email + phone.
- Compliance line: `© 2025–2026 GTQ Defence Systems Pvt. Ltd. CIN: [OPEN]. All rights reserved.`
- Social: LinkedIn (primary for B2B/defence), X, YouTube `[OPEN]`.

---

## 6. Voice & Tone

- **Restrained, technical, declarative.** Defence buyers distrust marketing fluff. Short sentences. Numbers over adjectives.
- **No swagger, no fear-mongering.** "Build to Protect" is the centre; the robot is a shield, not a sword. Avoid weaponised framing.
- **Plain English with precise technical terms.** "Operator-in-the-loop teleoperation" — yes. "Revolutionary AI-powered next-gen synergy" — never.
- **National pride, unstated.** Don't shout *Indian*; design it in (tricolour accent, Devanagari numeral or motif used once with intent, geographic references).
- **Honesty about autonomy.** This is a teleop-first platform per the MR positioning. Don't overclaim full autonomy.

**Words to use:** safeguard, protect, hostile, hazardous, indigenous, field, operator, mission, platform, sensor, payload, ruggedised, IP67, MIL-STD.

**Words to avoid:** killer, lethal, terminator, AI overlord, revolutionary, disrupt, game-changer, synergy.

---

## 7. Visual & Design Direction `[INFERRED — pick one, commit]`

The current site is a Lovable default; the redesign should pick a deliberate aesthetic. Two strong directions:

### Direction A — "Engineering Brief" (recommended)
- **Mood:** Restrained, technical, document-grade. Think Anduril, Shield AI, Saronic, but quieter.
- **Palette:**
  - Background: `#0A0E14` (near-black with navy bias)
  - Surface: `#11161D`
  - Border / hairline: `#1E2630`
  - Text primary: `#E6EAF0`
  - Text muted: `#8A95A5`
  - Accent (single, sharp): `#FF6A2C` (a hazard/safety orange — earns the "protect" theme; also evokes Indian saffron without literalism)
  - Optional second accent: `#0F4D7A` (deep procedural blue) for data viz only.
- **Typography:**
  - Display: a sharp, technical sans — *NB Akademie*, *Söhne Breit*, *Neue Haas Grotesk Display*, or open-source equivalents *Inter Display* (use sparingly — see below) or *Geist*. Avoid Space Grotesk (overused).
  - Body: a clean humanist sans — *Söhne*, *General Sans*, *Geist Sans*.
  - Mono (for specs, code, telemetry): *JetBrains Mono*, *Berkeley Mono*, *IBM Plex Mono*.
  - **Distinctive pairing recommendation:** *Editorial New* (display) + *General Sans* (body) + *JetBrains Mono* (data). This trio is rarely used by competitors and reads "serious engineering doc with personality."
- **Layout:** 12-col, generous gutters, hairline rules, ample whitespace. Spec tables and timeline rows. Asymmetric hero (60/40 split — copy left, platform render right).
- **Motion:** Sparse. Stagger reveal on first scroll only. No parallax. Hover states with crisp 120ms transitions. One signature touch: a subtle MR-style **HUD reticle** that tracks the cursor on the hero.
- **Imagery:** Field photography (dust, sodium lamps, monsoon rain). Avoid stock 3D renders that look generic.

### Direction B — "MR Operator POV"
- **Mood:** Cinematic, immersive. The whole site feels like looking through an MR headset.
- Heads-up display chrome — corner brackets, scan lines, depth grid backgrounds.
- Reserved for a brand that wants to be more dramatic; harder to keep tasteful.

> **Default to Direction A** unless the founder explicitly wants drama. A is closer to how Indian defence procurement actually buys.

### Iconography
- Custom line icons at 1.5px stroke, slightly rounded terminals. Avoid Lucide/Heroicons defaults verbatim — derive a small bespoke set (8–12 icons).

### Logo
- Current logo `[OPEN]` — verify on live site. If the existing mark is weak, the redesign brief should include "evaluate wordmark refinement; preserve the GTQ initial-mark equity."

---

## 8. Tech Stack Recommendation

The current site is **Lovable → React + Vite + Tailwind**. For a rebuild keep the foundation but add structure:

```
Framework         : Next.js 15 (App Router) — for SEO, OG, routing, image optim
                    [alternative: Astro if you want truly static-first]
Styling           : Tailwind CSS + CSS variables for the design tokens above
Components        : Hand-built; do NOT lean on shadcn defaults visibly
Motion            : Motion (framer-motion successor) — sparingly
3D / WebGL        : React-three-fiber only if a Mbotics 3D viewer is in scope; else GLBs as videos
Forms             : React-hook-form + Zod; submissions to Resend / Formspree / a simple API route
CMS               : Sanity or Payload if /news, /careers, /applications will be edited often;
                    skip CMS for v1 and use MDX
Analytics         : Plausible (privacy-first, defence buyers care) over GA4
Hosting           : Vercel or Cloudflare Pages
Accessibility     : WCAG 2.2 AA — defence/government RFPs increasingly require it
Performance budget: LCP <2.0s, CLS <0.1, JS <120KB gz on the home route
```

---

## 9. SEO & Metadata

Carry these forward (they're already good — keep them):

```html
<title>GTQ Defence Systems — Build to Protect | Mbotics MR + Robotics</title>
<meta name="description"
      content="GTQ Defence Systems builds Mbotics — MR + robotics humanoid platforms
               that safeguard soldiers and workers in hostile and hazardous
               environments. Indigenous defence tech from India.">
<meta name="author" content="GTQ Defence Systems Pvt. Ltd.">
<link rel="canonical" href="https://gtqdefencesystems.com/">  <!-- fix: was pointing to genesistq.com -->
<meta property="og:type" content="website">
<meta property="og:title" content="GTQ Defence Systems — Build to Protect | Mbotics MR + Robotics">
<meta property="og:description" content="<same as description>">
<meta property="og:image" content="<host a new OG image at /og.png, 1200×630>">
<meta name="twitter:card" content="summary_large_image">
```

**Per-page meta:** Each route gets its own `<title>` and `<meta description>`. The current site likely has a single set — fix this.

**Structured data (JSON-LD):** Add `Organization` schema with `name`, `legalName`, `url`, `logo`, `address`, `sameAs` (LinkedIn etc.). Add `Product` schema on `/mbotics`.

**robots.txt + sitemap.xml:** Both are likely missing. Add them.

**Canonical fix:** The current canonical tag points to `genesistq.com` which 404s. Either (a) finish that migration and 301 `gtqdefencesystems.com` → `genesistq.com`, or (b) drop the canonical override. Don't ship both.

---

## 10. What I Could Not Verify — Open Items

Before this brief is "final", confirm:

1. **Full route list** — is there a `/blog`, `/investors`, `/press`, `/legal`, `/privacy`, `/terms`?
2. **Mbotics product variants** — one platform or multiple?
3. **Real specifications** — height, weight, payload, runtime, environmental ratings, comms range.
4. **Leadership names & bios.**
5. **Affiliations** — iDEX, DRDO, T-Hub, AIC, NRDC, IIT incubators, MoD contracts. Don't display a logo you can't justify.
6. **Funding** — disclosed amounts, investors.
7. **Existing imagery** — what photo/video assets exist? If none, this is a budget line for the rebuild (a 2-day field shoot dominates the visual identity).
8. **Logo source files** — SVG of the current mark.
9. **Contact details** — registered office, CIN, GST.
10. **Whether the `genesistq.com` migration is intended.**

---

## 11. How to Use This File

When prompting the redesign assistant, paste the whole file and add:

> "Build the GTQ Defence Systems site per the attached context. Use Direction A (Engineering Brief). Treat `[INFERRED]` blocks as starting drafts I will refine. Leave `[OPEN]` fields as visible placeholders (`{{leadership-bios}}`) so I can fill them later. Generate `/`, `/mbotics`, `/technology`, `/applications`, `/about`, `/contact` as real routes; collapse `/news` and `/careers` into single-section stubs for v1."

That prompt + this file is enough for a coherent v1.

---

*End of context file.*
