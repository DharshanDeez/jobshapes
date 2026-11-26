import { ExternalLink } from 'lucide-react'
import { cn } from '../../lib/cn'

type ApplyLinkProps = {
  href: string
  className?: string
  compact?: boolean
}

/**
 * Reusable Apply CTA.
 * Inline `color` beats Leaflet's default link styles inside popups.
 */
export function ApplyLink({ href, className, compact = false }: ApplyLinkProps) {
  const isMailto = href.startsWith('mailto:')

  return (
    <a
      href={href}
      target={isMailto ? undefined : '_blank'}
      rel={isMailto ? undefined : 'noopener noreferrer'}
      onClick={(event) => event.stopPropagation()}
      style={{ color: '#fff' }}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60 focus-visible:ring-offset-2',
        compact
          ? 'px-2.5 py-1 text-[11px] uppercase tracking-wide'
          : 'px-3 py-1.5 text-xs',
        'bg-stone-900 text-white hover:bg-teal-800 hover:text-white',
        className,
      )}
    >
      Apply
      {!isMailto ? (
        <ExternalLink
          className="h-3 w-3 text-white opacity-90"
          aria-hidden="true"
        />
      ) : null}
    </a>
  )
}
