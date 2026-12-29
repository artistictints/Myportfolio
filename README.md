# Manasi Sulebhavi — Portfolio

Personal portfolio of **Manasi Bhagyoday Sulebhavi** — Software Developer & Automation and Robotics Engineer based in Hubballi, India.

Built with **React 19**, **Vite**, and plain CSS. Clean dark-teal studio aesthetic with soft cyan/mint and coral accents, rounded bento cards, and a floating glass navigation bar.

## Sections

- **Hero** — portrait, roles, current role at StringStack.ai, and availability badge
- **Skills** — interactive category tabs (AI & Development, Languages & Frameworks, Database & Tools, Engineering)
- **Projects & Real-World Experience** — expandable case-study cards covering Maint Assist (AI/RAG), Artistic Tints (full-stack e-commerce), Team Euros Racing (BAJA SAE India), Water Bottle Carrying Robot, and Toyota Kirloskar Motors (professional experience), with GitHub repository links
- **Experience & Education** — work timeline and education cards
- **Beyond Code** — Artistic Tints art studio and signature color palette
- **Contact** — `mailto:` enquiry form, social links, and resume button
- **Footer** — quick navigation and back-to-top

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run oxlint |

## Editing Content

All portfolio text, projects, links, skills, experience, and social URLs live in one place:

```
src/data/portfolio.js
```

Before deploying, update the placeholders in `src/data/portfolio.js`:
- `profile.email` — professional email address
- `profile.socials.linkedin` and `profile.socials.github` — profile URLs
- `public/resume.pdf` — add your resume PDF for the Resume / Download buttons
