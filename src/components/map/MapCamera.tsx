import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import {
  MAP_CENTER,
  MAP_DEFAULT_ZOOM,
  MAP_FOCUS_ZOOM,
} from '../../data/mapConfig'
import type { Job } from '../../types/job'

type MapCameraProps = {
  selectedJob: Job | null
  /** When the pane becomes visible again, refresh Leaflet's size. */
  isVisible?: boolean
}

/** Pixels to shift the focus point so pin + popup sit in the visual center. */
const POPUP_FOCUS_OFFSET_Y = 100

/**
 * Centers the map on the selected job whenever selection or visibility changes.
 *
 * 1. invalidateSize first (container must have real dimensions)
 * 2. flyTo a point slightly south of the pin so the open popup doesn't sit
 *    clipped against the top edge
 */
export function MapCamera({
  selectedJob,
  isVisible = true,
}: MapCameraProps) {
  const map = useMap()
  const selectedId = selectedJob?.id ?? null

  useEffect(() => {
    if (!isVisible) return

    const timeoutId = window.setTimeout(() => {
      map.invalidateSize({ animate: false })

      if (!selectedJob?.location) {
        map.flyTo([MAP_CENTER.lat, MAP_CENTER.lng], MAP_DEFAULT_ZOOM, {
          duration: 0.6,
        })
        return
      }

      const { lat, lng } = selectedJob.location
      const zoom = MAP_FOCUS_ZOOM

      // Offset the view center so the marker lands below mid-screen (room for popup).
      const projected = map.project([lat, lng], zoom)
      projected.y -= POPUP_FOCUS_OFFSET_Y
      const target = map.unproject(projected, zoom)

      map.flyTo(target, zoom, { duration: 0.75 })
    }, 80)

    return () => window.clearTimeout(timeoutId)
  }, [map, selectedJob, selectedId, isVisible])

  return null
}
