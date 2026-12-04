# MESA COFFEE

A static, multi-page specialty coffee website for **MESA COFFEE** (Kannur, Kerala), built with React 18, Vite, Tailwind CSS v3.4, Framer Motion, React Router DOM v6, and Lucide icons.

## Setup & Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing Content (`/src/data`)

All copy, imagery, menu offerings, services, team bios, and job openings live in `src/data/`:

- `src/data/siteConfig.js` — Brand info, Kannur address, phone, email, hours, socials, page titles/descriptions, home hero & story copy, and contact settings.
- `src/data/navLinks.js` — Primary navigation items and CTA button.
- `src/data/images.js` — Centralized Unsplash image URLs and descriptive `alt` text.
- `src/data/menu.js` — Menu categories (`Espresso`, `Brewed`, `Cold`, `Tea and Others`, `Pastries`), INR pricing, tags (`Vegan`, `Bestseller`, `New`), and allergen notes.
- `src/data/services.js` — Service cards, three-step workflow, and roastery subscription highlight.
- `src/data/team.js` — About Us story, timeline milestones, values, impact stats, and team profiles.
- `src/data/testimonials.js` — Guest quotes.
- `src/data/faqs.js` — Frequently asked questions for the accordion.
- `src/data/jobs.js` — Workplace perks and open career roles.

