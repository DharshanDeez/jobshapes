import { lazy, useCallback, useState } from 'react'
import { SAMPLE_JOBS } from './data/jobs'
import { useJobSelection } from './hooks/useJobSelection'
import { useIsDesktop } from './hooks/useMediaQuery'
import { AppHeader } from './components/layout/AppHeader'
import {
  MobilePaneTabs,
  type MobilePane,
} from './components/layout/MobilePaneTabs'
import { Workspace } from './components/layout/Workspace'

/**
 * Code-split Leaflet + react-leaflet into their own chunk.
 * Initial paint only needs the shell + job list.
 */
const JobMap = lazy(() =>
  import('./components/map/JobMap').then((module) => ({
    default: module.JobMap,
  })),
)

function App() {
  const isDesktop = useIsDesktop()
  const [mobilePane, setMobilePane] = useState<MobilePane>('list')

  // Selecting a job on mobile jumps to the Map tab for the fly-to / popup.
  const handleAfterSelect = useCallback(() => {
    setMobilePane('map')
  }, [])

  const { selectedJobId, selectedJob, selectJob } = useJobSelection({
    jobs: SAMPLE_JOBS,
    onSelect: handleAfterSelect,
  })

  const showList = isDesktop || mobilePane === 'list'
  const showMap = isDesktop || mobilePane === 'map'

  return (
    <div className="flex h-svh min-h-svh flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_#d1fae5_0%,_transparent_42%),radial-gradient(ellipse_at_bottom_right,_#fef3c7_0%,_transparent_40%),linear-gradient(180deg,_#fafaf9_0%,_#f5f5f4_100%)] text-stone-800">
      <AppHeader />
      <MobilePaneTabs active={mobilePane} onChange={setMobilePane} />

      <Workspace
        jobs={SAMPLE_JOBS}
        selectedJobId={selectedJobId}
        onSelectJob={selectJob}
        showList={showList}
        showMap={showMap}
        map={
          <JobMap
            selectedJob={selectedJob}
            onSelectJob={selectJob}
            isVisible={showMap}
          />
        }
      />
    </div>
  )
}

export default App
