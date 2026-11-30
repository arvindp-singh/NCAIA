# NCAIA Website

Website for the National Council of Asian Indian Associations (NCAIA), a nonprofit organization headquartered in Virginia, USA. Live at [ncaiausa.org](https://ncaiausa.org).

## Tech stack

- React 18 with Vite
- Tailwind CSS and Radix UI components
- React Router for page navigation
- TanStack Query for data fetching
- Docker and nginx for production, behind a Traefik proxy

## Prerequisites

- Node.js 20 or newer
- npm

## Run locally

```bash
git clone [https://github.com/arvindp-singh/NCAIA.git](https://github.com/arvindp-singh/NCAIA.git)
cd NCAIA
npm install
npm run dev
```

Open the local URL that Vite prints, usually http://localhost:5173.

## Scripts

| Command           | What it does                  |
| ----------------- | ----------------------------- |
| `npm run dev`     | Starts the dev server         |
| `npm run build`   | Builds the site into `dist/`  |
| `npm run preview` | Serves the built site locally |
| `npm run lint`    | Checks the code with ESLint   |

## Project structure
