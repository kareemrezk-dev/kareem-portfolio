# AGENTS.md — kareem-portfolio

Context for any AI coding tool (OpenCode, Antigravity, Codex, Muse) working in this repo. Read this before making changes.

## What this project is

Kareem Rezk's personal portfolio: a bilingual (Arabic/English) site with full RTL support, a horizontal slider homepage (Hero → Work → About → Contact), a `/work` projects page, project detail pages, and a secured admin panel for managing projects and images. Deployed on Vercel from `main` (pushes to `main` auto-deploy).

Live site: https://kareem-portfolio-lilac.vercel.app

## Stack

- Next.js 15.5.31 (App Router), React 18, plain JavaScript (no TypeScript, no Tailwind)
- CSS Modules + `globals.css`
- Supabase (`@supabase/supabase-js` v2): Postgres + Row Level Security + Storage bucket `projects`, Auth for the admin
- ESLint 9 with `eslint-config-next` 15.5.31
- `postcss` is pinned via `overrides` in `package.json` (8.5.23) — keep that override; it closes a vulnerability Next 15 still ships

## Commands

```bash
npm install
npm run dev     # local dev server, http://localhost:3000
npm run build   # production build — must pass before any commit
npm run start   # serve the production build
npm audit       # currently 0 vulnerabilities; keep it that way
```

There is no test suite and no lint script. Verify changes with `npm run build` plus manual checks in the browser (see Testing).

## Structure

- `src/app/` — routes: homepage slider, `work/` (list + `[slug]` detail), `admin/` (login + dashboard), `sitemap.js`
- `src/components/` — shared components (slider sections, WorkGrid, Preloader, Navbar, Hud, gallery/lightbox)
- `src/context/` — `LanguageContext` (switches `dir` between `rtl`/`ltr`)
- `src/lib/` — Supabase client and dictionaries
- `src/styles/` — global styles
- `src/middleware.js` — currently a pass-through; admin protection lives in Supabase RLS, not here
- `supabase-schema.sql` — the corrected schema + policies (source of truth for the database shape)
- `opencode.jsonc` — safe permissions for OpenCode (ask before edits/commands, `.env` reads denied, `git push` denied)

## Environment

Two public env vars, set locally in `.env.local` and in Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Never read, print, or commit `.env` files. The build currently fails if these are missing (sitemap/admin) — a guard for that is a known open item, not a reason to hardcode values.

## Database rules (Supabase)

- Table `projects` columns the code actually uses: `title`, `title_ar`, `slug`, `description`, `description_ar`, `tags`, `skills`, `role`, `role_color`, `year`, `live_url`, `github_url`, `cover_image`, `gallery_images`, `featured`, `order_index`. Old columns `cover_url`/`images` may still exist — do not use them.
- RLS is on: public read for the site; insert/update/delete and Storage upload/update/delete are admin-only (scoped by admin email in the policies). Public sign-ups are closed. **Never weaken these policies** or re-add "any authenticated user" access.
- Schema changes go through `supabase-schema.sql`, written to be safe on the existing database and safe to run twice (add missing columns explicitly, drop policies by querying `pg_policies`, end with a verification query). Editing the file alone does not change the live database — the SQL must be run in the Supabase SQL Editor, and the verification result checked, before calling it done.

## Things that break easily — read before touching

- **RTL slider:** `dir="rtl"` reverses the flex order of `.slidesWrap`, which used to hide every slide in Arabic mode. The fix is one rule in `src/app/page.module.css`: `:global(html[dir="rtl"]) .slidesWrap { flex-direction: row-reverse; }`. Do not remove it, do not flip the `translateX` sign, and test both languages after any slider/CSS change.
- **Image domains:** `next.config.js` restricts `next/image` to the Supabase hostname (from `NEXT_PUBLIC_SUPABASE_URL`, `*.supabase.co` fallback). Do not reopen it to `**`. The `/pricing` rewrite to `public/pricing.html` must stay.
- **Work query columns:** `/work` must select `title_ar`, `description_ar`, and `skills` along with the English fields, or Arabic visitors see English titles and no skills.
- **Preloader:** hooks must run before any conditional return (Rules of Hooks). Keep the current structure.
- **Dependency upgrades:** never `npm audit fix --force`. Patch updates first, re-measure, major upgrades on their own branch with a clean build + fresh audit before merging. Restart the dev server after dependency changes.

## Workflow rules for AI tools

1. **Plan before Build.** Analysis/diagnosis is read-only first: report findings with file/line references and a small proposed fix. Edit only after the plan is approved.
2. **One small, defined task at a time.** Name the exact files, what must not change, and the limits (usually: no commit, no new packages). Return the diff as the result.
3. **No commits or pushes by the tool.** Kareem reviews the diff, tests locally, then commits and pushes himself. Stage exact files, not `git add .` — watch for unrelated `package-lock.json` churn from local installs.
4. **Ask before** deleting files, installing packages, changing schema/policies, or anything that costs money or widens access.
5. Keep changes minimal and in the existing style (JavaScript, CSS Modules). Do not introduce TypeScript, Tailwind, or new libraries unless asked.

## Testing checklist (manual, before commit)

- `npm run build` passes.
- Homepage in English: all four slides reachable (wheel/keyboard/buttons), content visible.
- Homepage in Arabic: same, with RTL layout and images visible; reload while in Arabic.
- `/work` and a project detail page load; images from Supabase show.
- `/admin` login works; adding/editing a project still works after backend changes.
- `/pricing` still loads.

## Known open items

- Portfolio database is empty — projects still need to be added via admin before showing the site to anyone.
- Small UI/wording polish pending (some headings still English in Arabic mode, e.g. SELECTED WORK and the `/work` title/search/filter).
- Guard for missing Supabase env vars in `src/lib/supabase.js` / `src/app/sitemap.js` not yet implemented.
- `/work` page scroll: `overflow: hidden` on `html, body` may make rows below the first screen unreachable — unverified, check before "fixing".
