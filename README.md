<p align="center">
  <img src="docs/preview-hero.png" alt="The Frontier — Build Beyond Boundaries" width="100%" />
</p>

# The Frontier — Build Beyond Boundaries

**Submission for [The Frontier | Frontend Arena](https://unstop.com/hackathons/the-frontier-frontend-arena-1842146)** — a 6-hour individual frontend development challenge organized by Frontend Arena, evaluated by FAIE.

> 🚀 **Live demo:** _(deploy on Vercel — repo is zero-config ready)_

## 📸 Preview

| Desktop | Mobile |
| ------- | ------ |
| ![Full page](docs/preview-full.png) | ![Mobile](docs/preview-mobile.png) |

## ✨ What's inside

- **Editorial "expedition" art direction** — parchment + ink + vermillion palette, topographic contour field, scan-lined sun disc, paper grain. No template look.
- **Motion system** — staggered hero reveals, scroll parallax, mouse-tracking sun, scroll-progress bar, reveal-on-scroll sections, count-up stats, dual-direction marquees — all respecting `prefers-reduced-motion`.
- **Full event experience** — hero, stats band, brief pillars, 6-hour timeline (with live phase badge), prizes grid, allowed/not-allowed rules, animated FAIE rubric bars, participant voices marquee, FAQ accordion, CTA footer.
- **Responsive from 360px → 1440px+** — verified with automated headless-Chromium screenshot QA at mobile/tablet/desktop widths.
- **Zero console errors/warnings**, keyboard focus states, semantic landmarks, `aria` on interactive elements.

## 🛠 Tech stack

| Layer | Choice |
| ----- | ------ |
| Framework | React 19 + TypeScript (Vite 8) |
| Styling | Tailwind CSS v4 (CSS-first `@theme` design tokens) |
| Animation | Framer Motion |
| Icons | Lucide React |
| Fonts | Inter Variable + Space Grotesk Variable (self-hosted via Fontsource) |
| Lint | OxLint |
| QA | Playwright-core + headless Chromium screenshot/console scripts |
| Deploy | Vercel (zero-config Vite) |

## 🏗 Architecture

```
src/
├── components/
│   ├── layout/       # Navbar (scroll-spy, mobile menu)
│   ├── sections/     # Hero, Stats, Brief, Timeline, Prizes, Rules, Voices, FAQ, Footer
│   └── ui/           # Button, Badge, Card, Reveal, SectionHeading, Accordion, Marquee, ScrollProgress
├── hooks/            # useCountUp (IntersectionObserver-driven)
├── lib/              # cn() class merger
├── App.tsx           # Section composition
└── index.css         # @theme tokens, grain, utilities, reduced-motion
scripts/              # Visual QA: screenshots, OG card renderer, console checker
```

## 📦 Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run lint     # OxLint
```

## 🚀 Deploy (Vercel)

1. Import this repository in Vercel — framework auto-detected as **Vite**
2. Build command `npm run build`, output `dist/` (defaults)
3. Deploy — done

## 📜 Rules compliance (The Frontier)

- ✅ Individual participation — built solo
- ✅ Frontend-only — no backend, no databases, no server APIs
- ✅ Responsive & functional across devices
- ✅ AI-assisted development used and disclosed (built with an AI coding agent)
- ✅ Original work — no copied projects

## 🤖 AI disclosure

This project was designed and built with an AI coding agent (Arena.ai Agent Mode) — architecture, design system, motion and copy were generated and iterated under human direction, with automated visual QA (headless-browser screenshots) driving refinement.

---

**Event:** The Frontier — Build Beyond Boundaries · **Organizer:** Frontend Arena · **Evaluation:** FAIE
