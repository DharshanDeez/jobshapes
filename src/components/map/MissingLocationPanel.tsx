import { AnimatePresence, motion } from 'framer-motion'
import { MapPinOff } from 'lucide-react'
import type { Job } from '../../types/job'
import { ApplyLink } from '../jobs/ApplyLink'

type MissingLocationPanelProps = {
  job: Job | null
}

/**
 * Centered message when the selected job has no coordinates (e.g. remote).
 * Keeps the map visible underneath so context isn't lost.
 */
export function MissingLocationPanel({ job }: MissingLocationPanelProps) {
  const show = Boolean(job && !job.location)
  const isRemote = job?.city.toLowerCase() === 'remote'

  return (
    <AnimatePresence>
      {show && job ? (
        <motion.div
          key={job.id}
          className="pointer-events-none absolute inset-0 z-[1000] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <motion.div
            role="status"
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto w-full max-w-sm rounded-2xl border border-stone-200/80 bg-white/95 px-5 py-4 text-center shadow-xl shadow-stone-900/10 backdrop-blur"
          >
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-stone-600">
              <MapPinOff className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-800/70">
              {job.company}
            </p>
            <p className="mt-1 text-base font-semibold text-stone-900">
              {job.title}
            </p>
            <p className="mt-1 text-sm font-medium text-stone-800">
              {isRemote ? 'Fully remote' : 'Location unavailable'}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-500">
              {isRemote
                ? 'No office pin for this role — apply from anywhere.'
                : 'This role has no map pin — it still appears in the job list.'}
            </p>
            <div className="mt-4 flex justify-center">
              <ApplyLink href={job.applyUrl} />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
