import { AlertTriangle } from 'lucide-react'

type MapFallbackProps = {
  title: string
  message: string
  onRetry?: () => void
}

/** Clear empty-state when the map fails to load (tiles or render error). */
export function MapFallback({ title, message, onRetry }: MapFallbackProps) {
  return (
    <div
      role="alert"
      className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_top,_#ecfdf5_0%,_#f5f5f4_55%,_#e7e5e4_100%)] px-6 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-900 text-white shadow-lg shadow-stone-900/20">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <div className="max-w-sm">
        <h3 className="text-base font-semibold text-stone-900">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-stone-500">{message}</p>
      </div>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-1 rounded-lg bg-stone-900 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60 focus-visible:ring-offset-2"
        >
          Retry map
        </button>
      ) : null}
    </div>
  )
}
