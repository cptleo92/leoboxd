# leoboxd

A small web app that fetches movies from [The Movie Database (TMDB)](https://www.themoviedb.org/) and displays them in a grid of cards.

## Requirements

- Node `^20.19.0 || >=22.12.0`

## Getting Started

You need your own [TMDB API key](https://developer.themoviedb.org/docs/getting-started). Copy the example env file and paste the key in:

```bash
cp .env.example .env   # then set TMDB_API_KEY=<your key>
```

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
| `npm test`        | Run unit tests with Vitest                   |

## Stack

- [TanStack Start](https://tanstack.com/start) (React, file-based routing, SSR, server functions)
- [TanStack Query](https://tanstack.com/query)
- [Mantine](https://mantine.dev/) for UI components
- [Zod](https://zod.dev/) for validating URL params and TMDB responses
- [Vitest](https://vitest.dev/)
- [Biome](https://biomejs.dev/)
- [Nitro](https://nitro.build/) as the Node server adapter

## Project Structure

```
src/
  routes/        File-based routes (__root.tsx is the app shell, index.tsx is the movie grid)
  components/    UI components (movie card, grid, filters)
  lib/           Filter schema and TMDB client, schemas, image helpers (server-only client)
  server/        Server functions (the only code that talks to TMDB)
  queries/       TanStack Query options for movies and genres
  integrations/  TanStack Query provider and devtools
  theme.ts       Mantine theme
  router.tsx     Router setup
docs/
  DECISIONS.md   Design decisions and trade-offs
```

## Deployment

`npm run build` produces a self-contained Node server in `.output/`. Deploy that directory to any Node host, set `TMDB_API_KEY` in the environment, and run:

```bash
node .output/server/index.mjs
```
