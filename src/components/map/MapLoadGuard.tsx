import { useEffect, useRef } from 'react'
import { useMap } from 'react-leaflet'
import { MAP_TILE_TIMEOUT_MS } from '../../data/mapConfig'

type MapLoadGuardProps = {
  onFailed: () => void
  /** Fired once the first tile paints — parent should keep the map mounted after this. */
  onReady?: () => void
  /** If the parent already saw a successful load this session, never fail again. */
  alreadyReady?: boolean
  isVisible?: boolean
}

/**
 * Detects *initial* tile load failure only.
 *
 * Switching jobs pans the map and requests new tiles — that must not tear the
 * map down. Browser HTTP cache usually serves nearby tiles; transient OSM
 * errors while online are ignored once we've painted at least one tile.
 */
export function MapLoadGuard({
  onFailed,
  onReady,
  alreadyReady = false,
  isVisible = true,
}: MapLoadGuardProps) {
  const map = useMap()
  const loadedRef = useRef(alreadyReady)
  const failedRef = useRef(false)
  const onReadyRef = useRef(onReady)
  const onFailedRef = useRef(onFailed)

  onReadyRef.current = onReady
  onFailedRef.current = onFailed

  useEffect(() => {
    if (alreadyReady) {
      loadedRef.current = true
    }
  }, [alreadyReady])

  useEffect(() => {
    if (!isVisible) return
    if (loadedRef.current) return

    const markReady = () => {
      if (loadedRef.current) return
      loadedRef.current = true
      onReadyRef.current?.()
    }

    const fail = () => {
      if (failedRef.current || loadedRef.current) return
      failedRef.current = true
      onFailedRef.current()
    }

    const isOffline = () =>
      typeof navigator !== 'undefined' && navigator.onLine === false

    const onTileLoad = () => markReady()

    // Per-tile errors while panning between jobs are normal (cache miss /
    // OSM blip). Only treat them as fatal when we are offline and have never
    // painted a tile.
    const onTileError = () => {
      if (loadedRef.current || !isOffline()) return
      fail()
    }

    const onOffline = () => {
      if (!loadedRef.current) fail()
    }

    map.on('tileload', onTileLoad)
    map.on('tileerror', onTileError)
    window.addEventListener('offline', onOffline)

    // Listeners often attach after the first cached tiles already painted
    // (Strict Mode remount / fast cache). Inspect the DOM once.
    const hasPaintedTile = Boolean(
      map.getContainer().querySelector('.leaflet-tile-loaded'),
    )
    if (hasPaintedTile) {
      markReady()
    }

    const timeoutId = window.setTimeout(() => {
      if (loadedRef.current) return
      const stillEmpty = !map
        .getContainer()
        .querySelector('.leaflet-tile-loaded')
      // Initial paint never happened — show retry (offline or tiles blocked).
      if (stillEmpty) fail()
    }, MAP_TILE_TIMEOUT_MS)

    return () => {
      map.off('tileload', onTileLoad)
      map.off('tileerror', onTileError)
      window.removeEventListener('offline', onOffline)
      window.clearTimeout(timeoutId)
    }
  }, [map, isVisible, alreadyReady])

  return null
}
