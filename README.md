# Manasi Sulebhavi — Portfolio

Personal portfolio of **Manasi Bhagyoday Sulebhavi** — Software Developer & Automation and Robotics Engineer based in Hubballi, India.

**Live site:** https://artistictints.github.io/Myportfolio/ — deployed automatically to GitHub Pages on every push to `main` via `.github/workflows/deploy.yml`.

### Search visibility
The site ships with SEO title/description, canonical URL, Open Graph + Twitter social preview (`public/og-image.png`), `schema.org/Person` structured data, a `<noscript>` text summary, `public/robots.txt`, and `public/sitemap.xml`.

To speed up indexing in Google:
1. Open [Google Search Console](https://search.google.com/search-console) and add `https://artistictints.github.io/Myportfolio/` as a URL-prefix property.
2. Verify ownership (HTML tag or DNS), then use **URL Inspection → Request Indexing** on the homepage.
3. Optionally import the property into [Bing Webmaster Tools](https://www.bing.com/webmasters/) for Bing/Copilot search.

Built with **React 19**, **Vite**, and plain CSS. Clean Gen Z studio aesthetic with soft cyan/mint and coral accents, rounded bento cards, and a floating glass navigation bar.

Includes **Light and Dark themes** (light by default) — switch anytime using the **Dark / Light** toggle in the navbar. Your choice is saved in `localStorage`.

Recruiter-friendly extras:
- **Recruiter quick scan** — at-a-glance current role, focus, factual project/skill counts, one-click **Copy email**, and **Save as PDF** (print-optimized layout that expands all case studies and shows GitHub URLs)
- **Project filter pills** — jump to All, AI & Software, Engineering, or Experience with live counts

## Sections

- **Hero** — portrait, roles, current role at StringStack.ai, and availability badge
- **Recruiter quick scan** — current role, focus, real project/skill counts, copy email, and Save as PDF
- **Skills** — interactive category tabs (AI & Development, Languages & Frameworks, Database & Tools, Engineering)
- **Projects & Real-World Experience** — filter pills and expandable case-study cards covering Maint Assist (AI/RAG), Artistic Tints (full-stack e-commerce), Team Euros Racing (BAJA SAE India), Water Bottle Carrying Robot, and Toyota Kirloskar Motors (professional experience), with GitHub repository links
- **Experience & Education** — work timeline and education cards
- **Beyond Code** — Artistic Tints art studio and signature color palette
- **Contact** — `mailto:` enquiry form (`artistictints2@gmail.com`), one-click Copy email, social links, and resume button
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

Contact email is set to `artistictints2@gmail.com`. Optional items to personalize before deploying:
- `profile.socials.linkedin` — exact LinkedIn profile URL (GitHub is already set to `https://github.com/artistictints`)
- `public/resume.pdf` — add your resume PDF for the Resume / Download buttons

## Theme Customization

Colors for both themes are defined as CSS custom properties in `src/index.css`:
- Dark theme tokens: `:root`
- Light theme tokens: `[data-theme="light"]`
