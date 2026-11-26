import { motion } from 'framer-motion'
import { MapPin, MapPinOff } from 'lucide-react'
import type { Job } from '../../types/job'
import { cn } from '../../lib/cn'
import { ApplyLink } from './ApplyLink'

type JobCardProps = {
  job: Job
  selected: boolean
  onSelect: (jobId: string) => void
}

/** Selectable list row — click focuses the map; Apply opens the career page. */
export function JobCard({ job, selected, onSelect }: JobCardProps) {
  const hasLocation = job.location !== null

  return (
    <motion.article
      layout
      initial={false}
      whileHover={{ y: selected ? 0 : -2 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group rounded-xl border px-4 py-3.5 text-left transition-[border-color,background-color,box-shadow,color] duration-300 ease-out',
        selected
          ? 'border-teal-600/45 bg-teal-50 shadow-md shadow-teal-900/5 ring-1 ring-teal-600/20'
          : 'border-stone-200/80 bg-white/70 hover:border-stone-300 hover:bg-white hover:shadow-sm',
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(job.id)}
        aria-pressed={selected}
        className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-800/70">
              {job.company}
            </p>
            <h3
              className={cn(
                'mt-1 text-[15px] font-semibold leading-snug text-stone-900 transition-colors duration-300',
                selected && 'text-teal-950',
              )}
            >
              {job.title}
            </h3>
          </div>
          <span
            className={cn(
              'mt-0.5 shrink-0 rounded-md px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide transition-colors duration-300',
              selected
                ? 'bg-teal-700 text-white'
                : 'bg-stone-100 text-stone-500 group-hover:bg-stone-200/80',
            )}
          >
            {job.employmentType}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span className="inline-flex items-center gap-1">
            {hasLocation ? (
              <MapPin
                className="h-3.5 w-3.5 text-teal-700/70"
                aria-hidden="true"
              />
            ) : (
              <MapPinOff
                className="h-3.5 w-3.5 text-stone-500"
                aria-hidden="true"
              />
            )}
            {job.city}
          </span>

          {hasLocation ? (
            <>
              <span aria-hidden="true" className="text-stone-300">
                ·
              </span>
              <span>{job.location!.pincode}</span>
              <span aria-hidden="true" className="text-stone-300">
                ·
              </span>
              <span className="truncate">{job.location!.label}</span>
            </>
          ) : (
            <span className="rounded-md bg-stone-100 px-2 py-0.5 font-medium text-stone-600 ring-1 ring-stone-200/80">
              {job.city.toLowerCase() === 'remote'
                ? 'Work from anywhere'
                : 'No map pin'}
            </span>
          )}
        </div>
      </button>

      <div className="mt-3 flex justify-end border-t border-stone-200/70 pt-3">
        <ApplyLink href={job.applyUrl} />
      </div>
    </motion.article>
  )
}
