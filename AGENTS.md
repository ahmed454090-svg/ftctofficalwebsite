# AGENTS.md

This document describes the project architecture for developers and AI agents working on this codebase.

## Project Overview

FTCF Elite — a premium family banking portal for the Family Trust & Care Foundation. Single-page application built with TanStack Start and deployed on Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + scoped inline styles |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx   — Root layout: sets page title "FTCF | Premium Family Banking Portal", loads Font Awesome CDN
    index.tsx    — Main portal page (entire site: header, hero, stats, vault, banking, reviews, form, footer)
    faq.tsx      — Unused FAQ page from original template scaffold
  styles.css     — Tailwind import + base body/code font styling
  router.tsx     — TanStack Router setup with scroll restoration
public/
  favicon.ico
netlify.toml     — Build: vite build → dist/client, dev server port 8888
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` — Root layout wrapping all pages
- `index.tsx` — Route for `/` (entire FTCF portal)
- `api.*.ts` — Server API endpoints (e.g., `api.resume-chat.ts` → `/api/resume-chat`)

### Architecture Decisions

**Single Route:** The entire portal (`FTCFPortal` component) lives in `src/routes/index.tsx`. It uses scoped `<style>` tags inside JSX rather than Tailwind classes for CSS custom properties and dark mode. This approach avoids modifying Tailwind config for the gold/navy theme tokens.

**Dark Mode:** React `useState` toggles a `.dark-mode` class on the wrapper div. CSS custom properties in the scoped style block override colors when `.dark-mode` is present.

**Tabbed Portal:** The Digital Management Vault uses React state (`activeTab`) to conditionally render the Central Reserve iframe or the Private Support WhatsApp panel. Inactive tab content is unmounted (not hidden).

**Form:** The Assistance Application form is a controlled component with a client-side submission confirmation state. No backend persistence currently — use `netlify-forms` or `netlify-database` skill to add persistence.

## CSS Conventions

- Scoped `<style>` in JSX with BEM-like `ftcf-` prefixed class names to avoid global collisions
- CSS custom properties (`--accent`, `--navy`, `--bg`, `--surface`, `--text`, `--glass`) for theming
- No Tailwind utility classes in the portal component — all styles are in the scoped block

## TypeScript Conventions

- Strict mode enabled
- Import paths use `@/` alias for `src/*`
- Type-only imports with `type` keyword

## State Management

- React `useState` only — no global state library needed for current feature set

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
npx netlify dev  # Start with Netlify feature emulation (port 8888)
npm run build    # Production build → dist/client
```

## Environment Variables

None required. The Central Reserve iframe points to `https://totalbalancerecord.netlify.app` — externally hosted, not part of this repository.
