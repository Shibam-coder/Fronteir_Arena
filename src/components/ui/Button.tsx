import { motion } from 'framer-motion'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'
type Size = 'sm' | 'md' | 'lg'

const base =
  'relative inline-flex items-center justify-center gap-2 font-medium tracking-tight whitespace-nowrap rounded-full transition-all duration-300 ease-out cursor-pointer select-none disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]'

const variants: Record<Variant, string> = {
  primary:
    'bg-neutral-900 text-neutral-50 hover:bg-neutral-700 shadow-[0_1px_2px_rgba(0,0,0,0.12),0_8px_24px_-12px_rgba(0,0,0,0.35)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.12),0_16px_32px_-12px_rgba(0,0,0,0.4)]',
  secondary:
    'bg-neutral-100 text-neutral-900 hover:bg-neutral-200/80 border border-neutral-200',
  ghost: 'bg-transparent text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100',
  outline:
    'bg-transparent text-neutral-900 border border-neutral-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-neutral-50',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-13 px-8 text-base',
}

export interface ButtonProps extends ComponentProps<typeof motion.button> {
  variant?: Variant
  size?: Size
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  )
}
