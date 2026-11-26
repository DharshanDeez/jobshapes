import { Suspense, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { JobList } from '../jobs'
import { MapFallback } from '../map/MapFallback'
import type { Job } from '../../types/job'
import { cn } from '../../lib/cn'

type WorkspaceProps = {
  jobs: Job[]
  selectedJobId: string | null
  onSelectJob: (jobId: string) => void
  showList: boolean
  showMap: boolean
  /** Lazily-loaded map tree passed from App (keeps this file free of Leaflet). */
  map: ReactNode
}

/**
 * Responsive workspace:
 * - Desktop: list beside map
 * - Mobile: tabs swap full-height panes; map stays mounted underneath the list
 *
 * The map section must stay a positioning context (`relative`) on desktop so
 * Leaflet sizes to the map column — not the whole main (which includes the list).
 */
export function Workspace({
  jobs,
  selectedJobId,
  onSelectJob,
  showList,
  showMap,
  map,
}: WorkspaceProps) {
  return (
    <main className="relative mx-auto flex min-h-0 w-full max-w-[1400px] flex-1 lg:flex-row">
      <section
        aria-label="Job map"
        className={cn(
          'z-0 min-h-0 overflow-hidden bg-stone-100/40',
          // Mobile: fill the workspace under the list overlay
          'max-lg:absolute max-lg:inset-0',
          // Desktop: flex column that IS the map's containing block
          'lg:relative lg:order-2 lg:flex-1',
        )}
      >
        <motion.div
          key={selectedJobId ?? 'none'}
          initial={{ opacity: 0.88 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-x-0 top-0 z-[500] h-1 origin-left bg-gradient-to-r from-teal-600/0 via-teal-600/70 to-teal-600/0"
        />

        <div
          className={cn(
            'absolute inset-0 transition-opacity duration-200',
            showMap
              ? 'pointer-events-auto opacity-100'
              : 'pointer-events-none opacity-0 lg:pointer-events-auto lg:opacity-100',
          )}
        >
          <Suspense
            fallback={
              <MapFallback
                title="Loading map"
                message="Preparing OpenStreetMap…"
              />
            }
          >
            {map}
          </Suspense>
        </div>
      </section>

      <div
        className={cn(
          'z-10 min-h-0 flex-col bg-[linear-gradient(180deg,_#fafaf9_0%,_#f5f5f4_100%)]',
          'lg:order-1 lg:w-[380px] lg:shrink-0 lg:border-r lg:border-stone-200/80 xl:w-[420px]',
          showList
            ? 'max-lg:absolute max-lg:inset-0 max-lg:flex lg:flex'
            : 'hidden lg:flex',
        )}
      >
        <JobList
          jobs={jobs}
          selectedJobId={selectedJobId}
          onSelect={onSelectJob}
        />
      </div>
    </main>
  )
}
