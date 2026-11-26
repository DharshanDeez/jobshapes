import { useCallback, useMemo, useState } from 'react'
import {
  findJobById,
  getDefaultSelectedJobId,
  SAMPLE_JOBS,
} from '../data/jobs'
import type { Job } from '../types/job'

type UseJobSelectionOptions = {
  jobs?: Job[]
  /** Called after a job is selected (e.g. switch mobile pane to Map). */
  onSelect?: (jobId: string) => void
}

/**
 * Shared selection state for the list + map.
 * Both surfaces call `selectJob` so highlighting stays in sync.
 */
export function useJobSelection({
  jobs = SAMPLE_JOBS,
  onSelect,
}: UseJobSelectionOptions = {}) {
  const [selectedJobId, setSelectedJobId] = useState<string | null>(() =>
    getDefaultSelectedJobId(jobs),
  )

  const selectedJob = useMemo(
    () => findJobById(selectedJobId, jobs),
    [jobs, selectedJobId],
  )

  const selectJob = useCallback(
    (jobId: string) => {
      setSelectedJobId(jobId)
      onSelect?.(jobId)
    },
    [onSelect],
  )

  return { selectedJobId, selectedJob, selectJob }
}
