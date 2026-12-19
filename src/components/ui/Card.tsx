import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]',
        hover &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.18)]',
        className,
      )}
    >
      {children}
    </div>
  )
}
