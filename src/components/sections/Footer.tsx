import { ArrowUpRight } from 'lucide-react'
import { Marquee } from '../ui/Marquee'

const MARQUEE_ITEMS = [
  'BUILD BEYOND BOUNDARIES',
  '19 DEC 2026',
  '6-HOUR CHALLENGE',
  'FRONTEND ARENA',
  'SOLO · ONLINE · FAIE',
  'THE FRONTIER',
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink/12 bg-parchment-deep">
      {/* CTA band */}
      <div className="container-page flex flex-col items-start justify-between gap-8 border-b border-ink/12 py-14 sm:flex-row sm:items-end sm:py-16">
        <div>
          <span className="eyebrow text-vermillion">Ready to cross the line?</span>
          <h2 className="mt-4 max-w-xl font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] font-semibold tracking-tight">
            The horizon is a starting point.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://unstop.com/hackathons/the-frontier-frontend-arena-1842146"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-parchment transition-colors hover:bg-vermillion"
          >
            Event page
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href="https://github.com/Shibam-coder/Fronteir_Arena"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/25 px-7 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-parchment"
          >
            GitHub repository
          </a>
        </div>
      </div>

      {/* Marquee */}
      <div className="border-b border-ink/12 py-5">
        <Marquee speed={42} className="text-ink/70" fadeFrom="from-parchment-deep/85">
          {MARQUEE_ITEMS.map((item) => (
            <span key={item} className="flex items-center gap-10 font-display text-sm font-semibold tracking-[0.14em] whitespace-nowrap">
              {item}
              <span className="size-1.5 rounded-full bg-vermillion" aria-hidden />
            </span>
          ))}
        </Marquee>
      </div>

      {/* Bottom */}
      <div className="container-page flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-ink text-[13px] font-bold text-parchment">
            F
          </span>
          <div className="text-sm">
            <span className="font-display font-semibold tracking-tight">THE FRONTIER</span>
            <span className="text-ink/50"> · Frontend Arena</span>
          </div>
        </div>
        <p className="font-mono text-[11px] tracking-wide text-ink/45">
          Built solo for THE FRONTIER build challenge · React + TypeScript + Tailwind + Framer Motion
        </p>
        <div className="flex gap-5">
          <a href="#top" className="text-[13px] font-medium text-ink-soft hover:text-vermillion">
            Back to top
          </a>
          <a
            href="https://github.com/Shibam-coder"
            target="_blank"
            rel="noreferrer"
            className="text-[13px] font-medium text-ink-soft hover:text-vermillion"
          >
            Shibam-coder
          </a>
        </div>
      </div>
    </footer>
  )
}
