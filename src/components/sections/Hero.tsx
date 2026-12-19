import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'

const WORDS = ['BUILD', 'BEYOND', 'BOUNDARIES']

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])
  const ySun = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0.15])

  // Subtle mouse parallax on the sun
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sunX = useSpring(useTransform(mx, [-1, 1], [0, reduce ? 0 : 26]), { stiffness: 60, damping: 18 })

  return (
    <section
      ref={ref}
      id="top"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
        my.set(((e.clientY - r.top) / r.height) * 2 - 1)
      }}
      className="grain relative flex min-h-dvh flex-col justify-between overflow-hidden pt-24 sm:pt-28"
    >
      {/* Topographic contours */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <pattern id="topo" width="720" height="480" patternUnits="userSpaceOnUse">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <path
                key={i}
                d={`M-40 ${60 + i * 56} C 140 ${20 + i * 56}, 300 ${110 + i * 56}, 480 ${
                  55 + i * 56
                } S 700 ${15 + i * 56}, 780 ${70 + i * 56}`}
                fill="none"
                stroke="#16150f"
                strokeWidth="1"
                opacity={0.06 + i * 0.004}
              />
            ))}
            <circle cx="560" cy="130" r="86" fill="none" stroke="#16150f" strokeWidth="1" opacity="0.05" />
            <circle cx="560" cy="130" r="118" fill="none" stroke="#16150f" strokeWidth="1" opacity="0.04" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#topo)" />
      </svg>

      {/* Sun disc */}
      <motion.div
        aria-hidden
        style={{ y: ySun, x: sunX, opacity: fade }}
        className="pointer-events-none absolute top-[14%] right-[-8%] aspect-square w-[52vw] max-w-[560px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#ff8a4d,#e24d1c_58%,#c23d12)] opacity-90 sm:top-[10%] sm:right-[4%]"
      >
        <div className="absolute inset-0 rounded-full mix-blend-multiply opacity-30 [background:repeating-linear-gradient(0deg,transparent_0_5px,rgba(22,21,15,0.35)_5px_6px)]" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ y: yText, opacity: fade }} className="container-page relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-vermillion"
        >
          <span className="eyebrow">19 · 12 · 2026</span>
          <span className="h-px w-10 bg-vermillion/50" />
          <span className="eyebrow text-ink-soft">6-Hour Build Challenge</span>
        </motion.div>

        <h1 className="mt-6 font-display leading-[0.88] font-semibold tracking-[-0.03em]">
          {WORDS.map((word, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.12 + i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block text-[clamp(3.2rem,12.5vw,10.5rem)]"
              >
                {word}
                {i === WORDS.length - 1 && (
                  <span className="text-vermillion">.</span>
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
        >
          A 6-hour individual frontend development challenge by{' '}
          <strong className="font-semibold text-ink">Frontend Arena</strong>. Build a
          creative, responsive and functional web experience — where creativity meets
          technical execution.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.68 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#brief"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-parchment transition-colors hover:bg-vermillion"
          >
            Read the brief
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href="https://unstop.com/hackathons/the-frontier-frontend-arena-1842146"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/25 px-7 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-parchment"
          >
            Event page
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="relative z-10 border-t border-ink/12"
      >
        <div className="container-page flex items-center justify-between gap-4 py-4 text-ink-soft">
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            {['Individual', 'Frontend-only', 'FAIE-evaluated', 'Online'].map((t) => (
              <span key={t} className="eyebrow flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-vermillion" aria-hidden />
                {t}
              </span>
            ))}
          </div>
          <a
            href="#brief"
            aria-label="Scroll to brief"
            className="hidden size-9 shrink-0 animate-bounce place-items-center rounded-full border border-ink/20 text-ink sm:grid"
          >
            <ArrowDown size={15} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
