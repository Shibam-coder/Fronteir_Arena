import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function Badge({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-4 py-1.5 text-xs font-medium tracking-wide text-neutral-600 backdrop-blur-sm',
        className,
      )}
    >
      {children}
    </span>
  )
}
