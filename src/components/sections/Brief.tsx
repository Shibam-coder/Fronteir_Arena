import { Compass, Layers, Sparkles, Zap } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Creativity first',
    text: 'Turn a given problem statement into an experience that feels designed, not generated. Originality is what separates the leaderboard.',
  },
  {
    icon: Layers,
    title: 'Function & flow',
    text: 'Every interaction must work. Responsive layouts, real state, thoughtful edge cases — polish that survives a judge’s click-through.',
  },
  {
    icon: Zap,
    title: 'Ship in 6 hours',
    text: 'A tight window rewards focus: scope deliberately, build the core experience first, then layer the details that make it memorable.',
  },
  {
    icon: Compass,
    title: 'Solo expedition',
    text: 'Individual participation only. Your decisions, your architecture, your design voice — from blank page to deployed build.',
  },
]

export function Brief() {
  return (
    <section id="brief" className="relative border-t border-ink/12 py-20 sm:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="01 — The Brief"
              title={
                <>
                  One problem.
                  <br />
                  <span className="text-vermillion">Many minds.</span>
                  <br />
                  One champion.
                </>
              }
              description="The Frontier is designed for developers who enjoy building interfaces, experimenting with visual concepts, and turning ideas into functional web experiences."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <article className="group h-full rounded-2xl border border-ink/12 bg-white/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:bg-white hover:shadow-[0_18px_50px_-24px_rgba(22,21,15,0.35)]">
                  <span className="grid size-10 place-items-center rounded-full bg-ink text-parchment transition-colors group-hover:bg-vermillion">
                    <p.icon size={17} strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
