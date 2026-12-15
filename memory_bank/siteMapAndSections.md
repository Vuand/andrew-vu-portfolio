# Site Map & Sections

## Page Structure

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | One-scroll landing page — hook, proof, CTA |
| `/projects` | Projects Index | Filterable project cards with tag chips |
| `/projects/[slug]` | Project Case Study | Deep dive: problem → solution → architecture → results |
| `/security` | Security Proof | Cybersecurity credibility page — patterns, artifacts, proof |
| `/resume` | Resume | The public resume, experience first, with a button to request a PDF |
| `/contact` | Contact | Email copy-to-clipboard + optional lightweight form |

---

## Homepage Section Order

1. **Hero** — Headline, subhead, 3 buttons (Explore My Work, My Experience, Get in Touch)
2. **About Me** — Short bio beside 4 cards, each with a small scene that plays once
3. **Professional Experience** — Current role first, then a link to the full resume
4. **Featured Projects** — StrokeVision at full width, 3 project cards
5. **Technical Expertise** — Tabs: Infrastructure (default), Software, Cybersecurity
6. **Education & Achievements**
7. **Contact**

`HOME_SECTIONS` in `src/lib/constants.ts` must list these in the same order, or
the nav highlights the wrong section while scrolling.

---

## Navigation

**Sticky top nav** with:
- Logo/name (left) → links to `/`
- Links: Home, Projects, Security, Resume, Contact
- Theme toggle (dark/light) on far right; dark is the default for every visitor
- Active-section highlighting on homepage scroll
- Mobile: hamburger menu with slide-out

---

## Content Priorities

### 10-Second Scan (above the fold)
A visitor must understand:
1. Name and role (AI Infrastructure Engineer)
2. Also builds software, and played Division I tennis
3. Where to go next: work, experience, or contact

### 60-Second Read
A visitor should be able to:
1. Read About Me and see the 4 cards
2. Read the current role
3. Open the StrokeVision case study and move through the swing demo
4. See the range of skills
5. Find the resume and contact details

---

## Case Study Template (for `/projects/[slug]`)

Each project page follows this structure:
1. **Header**: Title, one-liner tagline, tags, status badge
2. **Problem**: What needed solving and why
3. **Role**: What Andrew specifically did
4. **Solution**: What was built and key decisions
5. **Architecture**: System design + diagram (or placeholder)
6. **Security & Reliability**: Threat mitigations, invariants, hardening
7. **Results**: Outcomes, metrics (or `[Add metric: ...]` placeholder)
8. **Tech Stack**: Listed with context
9. **Links / Artifacts**: GitHub, live site, screenshots, diagrams, demos

---

## Interactivity Checklist

- [ ] Sticky nav with active-section highlighting
- [ ] Scroll progress indicator on case study pages
- [ ] Filter chips on `/projects` (Full-Stack / Security / AI / Web / Infra)
- [ ] Copy-email button with toast notification
- [ ] Light/dark mode toggle with smooth transition
- [ ] Hover micro-interactions on cards
- [ ] Motion on scroll (Framer Motion, subtle)
- [ ] Keyboard accessible throughout
