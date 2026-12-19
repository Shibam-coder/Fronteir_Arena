import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  const dark = tone === 'dark'

  return (
    <div
      className={cn(
        'mb-12 flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={cn(
              'eyebrow',
              dark ? 'text-vermillion' : 'text-ink/45',
            )}
          >
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={cn(
            'font-display text-3xl leading-[1.06] font-semibold tracking-tight sm:text-4xl lg:text-5xl text-balance',
            dark ? 'text-parchment' : 'text-ink',
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              'max-w-2xl text-base leading-relaxed sm:text-lg',
              dark ? 'text-parchment/60' : 'text-ink-soft',
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
