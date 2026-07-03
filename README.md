# Shagufta Shahroz — Portfolio

A craft-forward personal portfolio built with Next.js. Warm editorial design, native CSS scroll animations, and a content-as-cards layout.

**Live:** https://www.shagufta-shahroz.com

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- Native CSS animations (scroll reveals, spring easing) — minimal JS
- Google Fonts: Fraunces (headings) + Source Sans 3 (body)
- Deployed on [Vercel](https://vercel.com/)

## Getting started

> Requires Node.js 18.18+ (Node 20 recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All copy — experience, projects, skills, certifications — lives in a single
typed file: [`data/portfolio.ts`](data/portfolio.ts). Update text there without
touching the components.

## Adding your resume

Drop a `resume.pdf` file into the [`public/`](public/) folder. The "Resume"
button in the hero links to `/resume.pdf`.

## Project structure

```
app/
  layout.tsx      # fonts, metadata, SEO
  page.tsx        # single-page composition
  globals.css     # design tokens + animations
components/        # Hero, About, WorkHighlights, Projects, Skills, Contact, ...
data/portfolio.ts  # single source of truth for content
```

## Deployment

Pushed to GitHub and connected to Vercel for automatic deploys on every push to
`main`. Custom domain `shagufta-shahroz.com` is configured in Vercel → Project
Settings → Domains.

## Scripts

| Command         | Description               |
| --------------- | ------------------------- |
| `npm run dev`   | Start the dev server      |
| `npm run build` | Production build          |
| `npm run start` | Serve the production build |
| `npm run lint`  | Lint the project          |
