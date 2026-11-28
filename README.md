<div align="center">

![Sketchbook Portfolio Banner](./public/readme/hero-notebook.svg)

# Tactile Sketchbook Portfolio

*An interactive, hand-crafted Next.js portfolio blending analog paper, chalk doodles, and responsive motion physics.*

[![Next.js](https://img.shields.io/badge/Next.js-16-171717?style=for-the-badge&logo=nextdotjs&logoColor=f5e1cd)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-171717?style=for-the-badge&logo=typescript&logoColor=e35342)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-171717?style=for-the-badge&logo=tailwindcss&logoColor=f5e1cd)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-171717?style=for-the-badge&logo=framer&logoColor=e35342)](https://www.framer.com/motion/)

</div>

---

## What Makes It Different

Instead of generic dark-mode grids, every interaction is built like a living sketchbook on a chalkboard canvas (`#191919`, `#e35342`, `#f5e1cd`):

- **Connected Home + About Book** — A single coral-bordered grid-paper notebook with a live IST clock, cycling descriptors, animal stickers, and 3 clipped brown lined-paper notes in distinct font themes.
- **Peeping Sketch Characters** — Hovering the Home, About, or Connect sheets brings expressive characters peeking from behind the edges and corners with eyes glancing around.
- **Misplaced Works Showcase** — Four tilted project cards (`Custom Transformer LLM`, `Wren`, `Swastha Setu`, `IntervPrep AI`) that show only their title at rest, smoothly expand on hover with a custom `ta-da!` cursor, and zero layout lag.
- **3-Beliefs Reference Cards** — Hovering any belief card in `"3 things I strongly believe in"` switches the cursor to `Hover me!` and enlarges the thought into a framed parchment anthem card.
- **Scroll-Linked Guide Character** — A left-side character holding a dynamic page board (`Home` → `About` → `Works` → `Connect` → `Footer`) leans with scroll velocity and swaps outfits per section.
- **Interactive Retro Computer Footer** — When the footer enters view, a runner sprints across to press the power button, booting `"An aspiring AI Engineer"` on the CRT screen above an infinite word-by-word wavy quote stream.

---

<div align="center">

![Animated Runners](./public/readme/wave-runners.svg)

</div>

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                  # Home route (Book, Works, Beliefs, LookFor, Footer)
│   ├── about/page.tsx            # Dedicated About sheet
│   ├── work/page.tsx             # Dedicated Works showcase & tech stack
│   ├── connect/page.tsx          # Dedicated Connect postcard & form
│   ├── not-found.tsx             # Interactive Snake 404 page
│   ├── layout.tsx                # Google Fonts & FrameShell wrapper
│   └── globals.css               # Paper textures, ocean wave keyframes & scrollbar rules
└── components/
    ├── FrameShell.tsx            # Staggered nav with 3-person hover greetings
    ├── AnimalSidebars.tsx        # Sketchy animal sidebars with hover name reveals
    ├── PageGuideBoard.tsx        # Scroll-physics character changing outfits per page
    ├── PeepingPerson.tsx         # Edge & corner peeping characters
    ├── SketchHoverTrio.tsx       # Contextual 3-person hover trio for buttons
    ├── SocialHolders.tsx         # Happy characters holding LinkedIn, GitHub & Email
    ├── Footer.tsx                # CRT power-on sequence & wavy quote stream
    ├── home/                     # HeroNotebook, AboutBookSection, WorksShowcase, BeliefsCanvas, LookForSection
    ├── about/                    # AboutSheet
    ├── work/                     # WorkArtifacts
    └── connect/                  # ConnectSheet
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Type-check, lint, and build for production
npx tsc --noEmit && npm run lint && npm run build
```

Open [http://localhost:3000](http://localhost:3000) to explore the sketchbook.
