import { useEffect, useRef } from 'react'
import { LayoutGroup } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import type { Job } from '../../types/job'
import { JobCard } from './JobCard'

type JobListProps = {
  jobs: Job[]
  selectedJobId: string | null
  onSelect: (jobId: string) => void
}

/** Scrollable job sidebar (full-screen pane on mobile). */
export function JobList({ jobs, selectedJobId, onSelect }: JobListProps) {
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({})

  // Keep the active card in view when selection comes from the map.
  useEffect(() => {
    if (!selectedJobId) return
    itemRefs.current[selectedJobId]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    })
  }, [selectedJobId])

  return (
    <aside className="flex h-full min-h-0 flex-col border-stone-200/80 bg-white/55 backdrop-blur-sm lg:border-r">
      <div className="shrink-0 border-b border-stone-200/70 px-4 py-4 sm:px-5">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-400">
          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
          Open roles
        </p>
        <h2 className="mt-1 text-lg font-semibold tracking-tight text-stone-900">
          {jobs.length} jobs near Hyderabad
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          Select a role to focus the map. Remote roles stay in the list without
          a pin.
        </p>
      </div>

      <LayoutGroup>
        <ul className="min-h-0 flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-3 py-3 sm:px-4">
          {jobs.map((job) => (
            <li
              key={job.id}
              ref={(node) => {
                itemRefs.current[job.id] = node
              }}
            >
              <JobCard
                job={job}
                selected={selectedJobId === job.id}
                onSelect={onSelect}
              />
            </li>
          ))}
        </ul>
      </LayoutGroup>
    </aside>
  )
}
