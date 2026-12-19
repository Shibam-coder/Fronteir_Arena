import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '../../lib/cn'

const LINKS = [
  { href: '#brief', label: 'The Brief' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#prizes', label: 'Prizes' },
  { href: '#rules', label: 'Rules' },
  { href: '#faq', label: 'FAQ' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const { scrollY } = useScroll()
  const reduce = useReducedMotion()
  const bgOpacity = useTransform(scrollY, [0, 60], [0, 1])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: highlight the section currently in view
  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        }
      },
      { rootMargin: '-30% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <motion.header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-shadow duration-300',
          scrolled && 'shadow-[0_1px_0_rgba(22,21,15,0.12)]',
        )}
      >
        <motion.div
          className="absolute inset-0 bg-parchment/85 backdrop-blur-md"
          style={{ opacity: reduce ? 1 : bgOpacity }}
        />
        <nav className="container-page relative flex h-16 items-center justify-between sm:h-18">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-full bg-ink text-[13px] font-bold text-parchment transition-colors group-hover:bg-vermillion">
              F
            </span>
            <span className="font-display text-sm font-semibold tracking-tight">
              THE FRONTIER
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'relative text-[13px] font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-vermillion after:transition-all',
                  active === link.href
                    ? 'text-ink after:w-full'
                    : 'text-ink-soft hover:text-ink after:w-0 hover:after:w-full',
                )}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Shibam-coder/Fronteir_Arena"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-parchment transition-colors hover:bg-vermillion sm:inline-flex"
            >
              Source
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-ink/15 text-ink lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-30 bg-parchment pt-20 lg:hidden"
        >
          <div className="container-page flex flex-col gap-1">
            {LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-ink/10 py-4 font-display text-2xl font-medium tracking-tight"
              >
                {link.label}
              </motion.a>
            ))}
            <a
              href="https://github.com/Shibam-coder/Fronteir_Arena"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-parchment"
            >
              Source <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>
      )}
    </>
  )
}
