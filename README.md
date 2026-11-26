# JobShapes — OpenStreetMap Job View

Responsive React + Vite app that plots **sample job locations** on OpenStreetMap (React Leaflet), with a selectable job list, Apply links, smooth selection, mobile Jobs/Map tabs, and map failure handling. **No API key required.**

## Stack

- React 19 + TypeScript + Vite
- React Leaflet + OpenStreetMap tiles
- Tailwind CSS v4
- Lucide React
- Framer Motion

## Setup

```bash
npm install
npm run dev
```

## What to demo

1. **Desktop:** job list beside the map — select a job → card highlight + map fly-to + popup (title, company, Apply).
2. **Map marker click** → same selection sync in the list.
3. **Apply** → opens the real career page in a new tab (titles match those JDs).
4. **Remote job** → Smartsheet Software Engineer I (Greenhouse link) has no pin; centered “Fully remote” panel + Apply.
5. **Mobile:** Jobs / Map tabs; selecting a job switches to Map.
6. **Map failure** → clear fallback with Retry (job list still works).

## Project structure

```
src/
  App.tsx                 # Shell: selection state, lazy-loaded map
  main.tsx
  index.css               # Tokens + Leaflet overrides
  types/job.ts            # Job / LocatedJob + type guard
  data/
    jobs.ts               # SAMPLE_JOBS (assessment links + pincodes)
    mapConfig.ts          # OSM tile URL, center, zoom
  hooks/
    useJobSelection.ts    # Shared list ↔ map selection
    useMediaQuery.ts      # Desktop breakpoint helper
  components/
    layout/               # Header, mobile tabs, workspace
    jobs/                 # List, card, Apply link
    map/                  # Lazy-loaded Leaflet feature module
```

## Sample data

Four Hyderabad roles from the assessment Apply links (`501218`, `500050`, `500032`, `500021`), titles from each live JD, plus one real **remote** Smartsheet role (`location: null`, no marker).
