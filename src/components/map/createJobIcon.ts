import L from 'leaflet'

/**
 * Custom divIcon so we avoid Leaflet's default image assets
 * (those break under Vite without extra bundler config).
 */
export function createJobIcon(selected: boolean) {
  const size = selected ? 36 : 28
  const color = selected ? '#0f766e' : '#1c1917'

  return L.divIcon({
    className: 'jobshapes-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 4],
    html: `
      <span class="jobshapes-marker__pin${selected ? ' is-selected' : ''}" style="--marker-color:${color};--marker-size:${size}px">
        <span class="jobshapes-marker__dot"></span>
      </span>
    `,
  })
}

export const idleJobIcon = createJobIcon(false)
export const activeJobIcon = createJobIcon(true)
