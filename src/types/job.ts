/**
 * Shared job domain types.
 * Keep UI components typed against these — not against raw JSON shapes.
 */

/** Geographic pin used by the map marker. */
export type JobLocation = {
  lat: number
  lng: number
  /** Human-readable area label shown in the list + popup. */
  label: string
  pincode: string
}

/** Single role in the JobShapes sample dataset. */
export type Job = {
  id: string
  title: string
  company: string
  city: string
  employmentType: string
  /** External careers URL opened by the Apply CTA. */
  applyUrl: string
  /**
   * Map coordinates when known.
   * `null` = no pin (e.g. remote / missing data) — list + message only.
   */
  location: JobLocation | null
}

/** Job that is guaranteed to have coordinates (safe for markers). */
export type LocatedJob = Job & { location: JobLocation }

/** Type guard used when filtering jobs for the map layer. */
export function isLocatedJob(job: Job): job is LocatedJob {
  return job.location !== null
}
