import { Briefcase, Map } from 'lucide-react'
import { cn } from '../../lib/cn'

export type MobilePane = 'list' | 'map'

type MobilePaneTabsProps = {
  active: MobilePane
  onChange: (pane: MobilePane) => void
}

const TABS: Array<{
  id: MobilePane
  label: string
  icon: typeof Briefcase
}> = [
  { id: 'list', label: 'Jobs', icon: Briefcase },
  { id: 'map', label: 'Map', icon: Map },
]

/** Jobs ↔ Map switcher — visible below the `lg` breakpoint only. */
export function MobilePaneTabs({ active, onChange }: MobilePaneTabsProps) {
  return (
    <div className="shrink-0 border-b border-stone-200/80 bg-white/80 px-3 py-2 backdrop-blur-md lg:hidden">
      <div
        role="tablist"
        aria-label="Mobile view"
        className="grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1"
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const selected = active === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onChange(id)}
              className={cn(
                'inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60',
                selected
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-500 hover:text-stone-700',
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
