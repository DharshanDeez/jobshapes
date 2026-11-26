/**
 * OpenStreetMap / Leaflet defaults.
 * Centralized so map components stay free of magic numbers.
 */

export const MAP_CENTER = { lat: 17.4065, lng: 78.42 } as const
export const MAP_DEFAULT_ZOOM = 11
export const MAP_FOCUS_ZOOM = 13

/** Public OSM raster tiles — no API key required. */
export const OSM_TILE_URL =
  'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'

export const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

/** How long we wait for the first tile before showing the fallback UI. */
export const MAP_TILE_TIMEOUT_MS = 10_000
