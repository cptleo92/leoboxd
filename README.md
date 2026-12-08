# leoboxd

A small web app that fetches movies from [The Movie Database (TMDB)](https://www.themoviedb.org/) and displays them in a grid of cards.

## Requirements

- Node `^20.19.0 || >=22.12.0`

## Getting Started

Build and run the production server (http://localhost:3000, override with `PORT`):

```bash
npm install
npm start
```

Run the dev server with hot reload:

```bash
npm run dev
```

## Scripts

| Script            | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm start`       | Build, then run the production server        |
| `npm run dev`     | Dev server on port 3000                      |
| `npm run build`   | Production build to `.output/`               |
| `npm run preview` | Preview the production build with Vite       |
| `npm run lint`    | Lint with Biome                              |
| `npm run format`  | Format with Biome                            |
| `npm run check`   | Lint + format check with Biome               |

## Stack

- [TanStack Start](https://tanstack.com/start) (React, file-based routing, SSR, server functions)
- [TanStack Query](https://tanstack.com/query)
- [Mantine](https://mantine.dev/) for UI components
- [Biome](https://biomejs.dev/)
- [Nitro](https://nitro.build/) as the Node server adapter

## Project Structure

```
src/
  routes/        File-based routes (__root.tsx is the app shell, index.tsx is the movie grid)
  components/    UI components (movie card, grid, filters)
  lib/           Data access (getMovies) and TMDB types, genres, image helpers
  data/          Sample /discover/movie response used until the live API is wired up
  integrations/  TanStack Query provider and devtools
  theme.ts       Mantine theme
  router.tsx     Router setup
docs/
  DECISIONS.md   Design decisions and trade-offs
```

## Deployment

`npm run build` produces a self-contained Node server in `.output/`. Deploy that directory to any Node host and run:

```bash
node .output/server/index.mjs
```
