import { useEffect, useRef } from 'react'
import { Marker, Popup } from 'react-leaflet'
import type L from 'leaflet'
import type { LocatedJob } from '../../types/job'
import { ApplyLink } from '../jobs/ApplyLink'
import { activeJobIcon, idleJobIcon } from './createJobIcon'

type JobMarkerProps = {
  job: LocatedJob
  selected: boolean
  onSelect: (jobId: string) => void
}

/**
 * One map pin + popup (company, title, Apply).
 * Popup opens automatically when the job is selected from the list.
 */
export function JobMarker({ job, selected, onSelect }: JobMarkerProps) {
  const markerRef = useRef<L.Marker | null>(null)

  useEffect(() => {
    const marker = markerRef.current
    if (!marker) return

    if (selected) marker.openPopup()
    else marker.closePopup()
  }, [selected])

  return (
    <Marker
      ref={markerRef}
      position={[job.location.lat, job.location.lng]}
      icon={selected ? activeJobIcon : idleJobIcon}
      eventHandlers={{
        click: () => onSelect(job.id),
      }}
    >
      <Popup
        // Camera already offsets for the popup — don't let Leaflet re-pan.
        autoPan={false}
        closeButton
      >
        <div className="max-w-[220px] font-[Manrope,system-ui,sans-serif]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-teal-700">
            {job.company}
          </p>
          <p className="mt-1 text-sm font-semibold leading-snug text-stone-900">
            {job.title}
          </p>
          <p className="mt-1.5 text-xs text-stone-500">
            {job.location.label} · {job.location.pincode}
          </p>
          <div className="mt-3">
            <ApplyLink href={job.applyUrl} className="w-full" />
          </div>
        </div>
      </Popup>
    </Marker>
  )
}
