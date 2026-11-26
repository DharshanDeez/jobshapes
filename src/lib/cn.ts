/**
 * Tiny className joiner — avoids pulling in a heavier utility for this app.
 */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}
