import { useCallback, useMemo, useRef, useState } from 'react'
import { MapContainer, TileLayer } from 'react-leaflet'
import { jobsWithLocation } from '../../data/jobs'
import {
  MAP_CENTER,
  MAP_DEFAULT_ZOOM,
  OSM_ATTRIBUTION,
  OSM_TILE_URL,
} from '../../data/mapConfig'
import type { Job } from '../../types/job'
import { JobMarker } from './JobMarker'
import { MapCamera } from './MapCamera'
import { MapErrorBoundary } from './MapErrorBoundary'
import { MapFallback } from './MapFallback'
import { MapLoadGuard } from './MapLoadGuard'
import { MissingLocationPanel } from './MissingLocationPanel'
import 'leaflet/dist/leaflet.css'

export type JobMapProps = {
  selectedJob: Job | null
  onSelectJob: (jobId: string) => void
  /** False while the mobile Map tab is hidden — keeps size/guards correct. */
  isVisible?: boolean
}

function JobMapSurface({
  selectedJob,
  onSelectJob,
  onTilesFailed,
  onTilesReady,
  mapReady,
  isVisible,
}: JobMapProps & {
  onTilesFailed: () => void
  onTilesReady: () => void
  mapReady: boolean
  isVisible: boolean
}) {
  const selectedLocatedId = useMemo(() => {
    if (!selectedJob?.location) return null
    return selectedJob.id
  }, [selectedJob])

  return (
    <div className="relative h-full min-h-[280px] w-full overflow-hidden">
      <MissingLocationPanel job={selectedJob} />

      <MapContainer
        center={[MAP_CENTER.lat, MAP_CENTER.lng]}
        zoom={MAP_DEFAULT_ZOOM}
        className="h-full w-full"
        scrollWheelZoom
      >
        <TileLayer attribution={OSM_ATTRIBUTION} url={OSM_TILE_URL} />
        <MapLoadGuard
          onFailed={onTilesFailed}
          onReady={onTilesReady}
          alreadyReady={mapReady}
          isVisible={isVisible}
        />
        <MapCamera selectedJob={selectedJob} isVisible={isVisible} />

        {jobsWithLocation.map((job) => (
          <JobMarker
            key={job.id}
            job={job}
            selected={selectedLocatedId === job.id}
            onSelect={onSelectJob}
          />
        ))}
      </MapContainer>
    </div>
  )
}

/**
 * Public map entry — owns retry/error state.
 * Loaded lazily from App so Leaflet stays out of the initial bundle.
 *
 * Job selection only pans the camera; it must not remount the map or trip
 * the tile-failure fallback once tiles have painted successfully.
 */
export function JobMap({
  selectedJob,
  onSelectJob,
  isVisible = true,
}: JobMapProps) {
  const [mapKey, setMapKey] = useState(0)
  const [tilesFailed, setTilesFailed] = useState(false)
  const [mapReady, setMapReady] = useState(false)
  const mapReadyRef = useRef(false)

  const handleTilesReady = useCallback(() => {
    mapReadyRef.current = true
    setMapReady(true)
  }, [])

  const handleTilesFailed = useCallback(() => {
    // Never replace a working map with Retry when the user is just
    // clicking through jobs (new tiles / pan). Only fail before first paint.
    if (mapReadyRef.current) return
    setTilesFailed(true)
  }, [])

  const handleRetry = useCallback(() => {
    mapReadyRef.current = false
    setTilesFailed(false)
    setMapReady(false)
    setMapKey((key) => key + 1)
  }, [])

  if (tilesFailed && !mapReady) {
    return (
      <MapFallback
        title="Map failed to load"
        message="We couldn't load OpenStreetMap tiles. Check your network connection, then try again. The job list still works."
        onRetry={handleRetry}
      />
    )
  }

  return (
    <MapErrorBoundary key={mapKey} onReset={handleRetry}>
      <JobMapSurface
        selectedJob={selectedJob}
        onSelectJob={onSelectJob}
        onTilesFailed={handleTilesFailed}
        onTilesReady={handleTilesReady}
        mapReady={mapReady}
        isVisible={isVisible}
      />
    </MapErrorBoundary>
  )
}

export default JobMap
