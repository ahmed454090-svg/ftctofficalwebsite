# FTCF | Premium Family Banking Portal

An interactive portal for the Family Trust & Care Foundation (FTCF), providing members with access to the digital management vault, institutional banking details, community testimonials, and an assistance application form.

## Tech Stack

- **Framework:** TanStack Start (React 19, TanStack Router v1)
- **Build:** Vite 7
- **Styling:** Tailwind CSS 4 + scoped inline styles
- **Deployment:** Netlify

## Features

- Dark/light mode toggle
- Tabbed digital vault (Central Reserve iframe + WhatsApp private support)
- Institutional banking details display
- Scrollable community testimonials
- Assistance application form with submission confirmation

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at [http://localhost:3000](http://localhost:3000). When running via Netlify CLI:

```bash
npx netlify dev
```

This starts on port 8888 with full Netlify feature emulation.

## Build

```bash
npm run build
```

Output is placed in `dist/client` as configured in `netlify.toml`.
