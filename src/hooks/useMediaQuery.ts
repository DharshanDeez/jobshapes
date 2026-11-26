import { useEffect, useState } from 'react'

/**
 * Subscribe to a CSS media query.
 * Useful for layout decisions that also affect behavior (e.g. mobile tabs).
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)

    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])

  return matches
}

/** Tailwind `lg` breakpoint — desktop split layout. */
export function useIsDesktop() {
  return useMediaQuery('(min-width: 1024px)')
}
