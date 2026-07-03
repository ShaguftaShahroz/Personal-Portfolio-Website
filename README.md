# Shagufta Shahroz — Personal Magazine

A warm, editorial personal site — part engineering portfolio, part travel log,
part journal. Built with Next.js, with a Supabase-backed writing corner where
posts are authored in-site and read by visitors with view counts.

**Live:** https://www.shagufta-shahroz.com

## The rooms

- **Home (`/`)** — landing hub / masthead linking to each room
- **Work (`/work`)** — the engineering portfolio (experience, projects, skills)
- **Travel (`/travel`)** — Instagram / YouTube embeds with captions + locations
- **Journal (`/journal`)** — long-form posts; `/journal/[slug]` shows a post + view count
- **Studio (`/admin`)** — magic-link login + editor to write/publish posts and manage travel entries

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Supabase](https://supabase.com/) — Postgres, Auth (magic link), Storage
- `react-markdown` + `remark-gfm` for post content
- Native CSS animations (scroll reveals, spring easing)
- Google Fonts: Fraunces (headings) + Source Sans 3 (body)
- Deployed on [Vercel](https://vercel.com/)

> The site is designed to build and run even before Supabase is connected —
> Journal and Travel show friendly empty states and the Studio shows a
> "not connected" notice.

## Getting started

> Requires Node.js 18.18+ (Node 20 recommended).

```bash
npm install
cp .env.local.example .env.local   # then fill in your Supabase values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Connecting Supabase

1. Create a project at [supabase.com](https://supabase.com/).
2. In the SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql) (creates
   `posts`, `travel_entries`, the `admins` allowlist, RLS policies, and the
   `increment_view` RPC).
3. Add yourself to the allowlist: `insert into admins (email) values ('you@example.com');`
4. (Optional) create the public `covers` storage bucket for cover images — see
   the commented block at the bottom of the schema file.
5. Copy your project URL + anon key from Project Settings → API into `.env.local`
   (and into Vercel env vars for production).
6. Visit `/admin/login`, enter your email, click the magic link, and start writing.

## Editing content

- **Work** copy lives in [`data/portfolio.ts`](data/portfolio.ts).
- **Journal** posts and **Travel** entries are managed from `/admin`.

## Project structure

```
app/
  page.tsx                 # landing hub
  work/ travel/ journal/   # public rooms
  admin/                   # protected studio (login + editor)
  auth/callback/           # magic-link code exchange
  globals.css              # design tokens + animations + article styles
components/                # UI + admin editor components
lib/
  supabase/                # browser + server clients, config, types
  queries.ts               # read helpers (degrade gracefully if unconfigured)
  auth.ts                  # admin allowlist check
data/portfolio.ts          # Work section content
supabase/schema.sql        # database schema + RLS
middleware.ts              # refreshes the Supabase auth session cookie
```

## Deployment

Connected to Vercel for automatic deploys on every push to `main`. Set
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel →
Project Settings → Environment Variables. Custom domain `shagufta-shahroz.com`
is configured under Project Settings → Domains.

## Scripts

| Command         | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Lint the project           |
