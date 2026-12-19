import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const STEPS = [
  {
    phase: 'Phase 01',
    time: '12:30 AM EST',
    title: 'Kickoff',
    text: 'The problem statement drops and the six-hour clock starts. Read it twice, sketch the flow, then decide scope.',
    live: true,
  },
  {
    phase: 'Phase 02',
    time: 'Hours 0–2',
    title: 'Architecture & skeleton',
    text: 'Set up the design system, routing and core layout. Build the primary journey end-to-end before any decoration.',
  },
  {
    phase: 'Phase 03',
    time: 'Hours 2–5',
    title: 'Depth & interaction',
    text: 'Fill in features, motion, states and content. Responsive passes at every breakpoint — mobile judges exist.',
  },
  {
    phase: 'Phase 04',
    time: 'Hour 6',
    title: 'Deploy & submit',
    text: 'Production build, live URL, source repo, README. Submit early — the latest of up to three attempts counts.',
  },
]

export function Timeline() {
  return (
    <section id="timeline" className="relative border-t border-ink/12 bg-ink py-20 text-parchment sm:py-28">
      <div className="container-page">
        <SectionHeading
          tone="dark"
          eyebrow="02 — Timeline"
          title="Six hours, four moves."
          description="19 December 2026 · 12:30 AM EST → 6:30 AM EST. One individual. One submission window that matters."
        />

        <ol className="relative grid gap-px overflow-hidden rounded-2xl border border-parchment/15 bg-parchment/15 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="h-full">
              <li className="group relative flex h-full flex-col gap-3 bg-ink p-6 transition-colors duration-300 hover:bg-ink-soft sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-vermillion">{s.phase}</span>
                  {s.live && (
                    <span className="flex items-center gap-1.5 rounded-full border border-vermillion/40 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-vermillion uppercase">
                      <span className="size-1.5 animate-pulse rounded-full bg-vermillion" />
                      Live
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-parchment/50">{s.time}</span>
                <h3 className="font-display text-xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-parchment/60">{s.text}</p>
                <span className="mt-auto pt-4 font-mono text-[11px] text-parchment/30">
                  0{i + 1} / 04
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
