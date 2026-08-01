# Portfolio — Gabriel Partogi

Personal portfolio site showcasing automation projects and AI-assisted development work.

**Live at:** https://gabrielpartogi.github.io/portfolio

## Tech Stack

- [Astro](https://astro.build) — static site generator
- [Tailwind CSS v4](https://tailwindcss.com) — styling
- [GitHub Pages](https://pages.github.com) — hosting
- [Excalidraw](https://excalidraw.com) — architecture diagrams

## Development

```bash
npm install
npm run dev
```

Open http://localhost:4321/portfolio

## Adding a New Project

1. Create a new `.md` file in `src/content/projects/`
2. Add frontmatter following this template:

```yaml
---
title: "Project Name"
summary: "One-line description for the card"
date: "2024-01"
tags: ["Tech1", "Tech2"]
diagram: "diagrams/project-arch.svg"  # optional
repo: "https://github.com/..."         # optional
status: "live"  # live | internal | archived
highlights:
  problem: "What problem did this solve?"
  aiRole: "What did AI help with?"
  outcome: "What was the measurable result?"
---

## Your case study content here...
```

3. Add your Excalidraw diagram:
   - Create the diagram in Excalidraw
   - Export as SVG
   - Save to `public/diagrams/your-diagram.svg`

4. Push to `main` — GitHub Actions will auto-deploy

## Adding Diagrams

1. Open [Excalidraw](https://excalidraw.com)
2. Create your architecture diagram
3. Export → SVG (with dark background if you prefer)
4. Save the `.excalidraw` file in `diagrams-source/` (for future editing)
5. Save the exported `.svg` in `public/diagrams/`

## Project Structure

```
src/
├── content/projects/    # Case study markdown files
├── components/          # Reusable Astro components
├── data/                # Site configuration
├── layouts/             # Page layouts
├── pages/               # Route pages
└── styles/              # Global CSS

public/
└── diagrams/            # Exported SVG diagrams
```
