/** Top brand bar — kept intentionally light. */
export function AppHeader() {
  return (
    <header className="relative z-20 border-b border-stone-200/70 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] items-center gap-3 px-4 py-3.5 sm:px-6">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-sm font-bold tracking-tight text-teal-300 shadow-md shadow-stone-900/20"
          aria-hidden="true"
        >
          JS
        </div>
        <div>
          <p className="font-[Fraunces,serif] text-lg leading-none tracking-tight text-stone-900">
            JobShapes
          </p>
          <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-stone-400">
            Maps job view
          </p>
        </div>
      </div>
    </header>
  )
}
