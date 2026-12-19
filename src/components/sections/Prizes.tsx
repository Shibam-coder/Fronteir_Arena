import { Award, Medal, Star, Trophy } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const PRIZES = [
  {
    rank: 'Winner',
    icon: Trophy,
    text: 'Winner certificate, prize in kind, and top-of-board recognition on the Frontier leaderboard.',
    accent: true,
  },
  {
    rank: '1st Runner-up',
    icon: Medal,
    text: 'Runner-up certificate and prize in kind for the second-highest evaluated submission.',
  },
  {
    rank: '2nd Runner-up',
    icon: Medal,
    text: 'Runner-up certificate and prize in kind for the third-highest evaluated submission.',
  },
  {
    rank: 'Top 10 Finalists',
    icon: Star,
    text: 'Finalist certificates for the ten highest-scoring builds of the challenge.',
  },
]

const SPECIALS = [
  {
    title: 'Outstanding UI/UX Design',
    text: 'Exceptional visual and interaction design may qualify for a 1–2 month unpaid internship at Frontend Arena.',
  },
  {
    title: 'Outstanding Frontend Development',
    text: 'Recognizes technical execution, architecture and code craft — also an internship fast-track.',
  },
]

export function Prizes() {
  return (
    <section id="prizes" className="relative border-t border-ink/12 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="03 — Rewards"
          title={
            <>
              Recognition for those who{' '}
              <span className="text-vermillion">build beyond</span>.
            </>
          }
          description="Certificate recognition for every participant — and exceptional UI/UX submissions may qualify for a 1–2 month unpaid internship at Frontend Arena."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PRIZES.map((p, i) => (
            <Reveal key={p.rank} delay={i * 0.07} className="h-full">
              <article
                className={
                  'group flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ' +
                  (p.accent
                    ? 'border-vermillion bg-vermillion text-parchment hover:shadow-[0_24px_60px_-28px_rgba(226,77,28,0.65)]'
                    : 'border-ink/12 bg-white/55 hover:border-ink/25 hover:bg-white')
                }
              >
                <p.icon
                  size={22}
                  strokeWidth={1.7}
                  className={p.accent ? 'text-parchment' : 'text-vermillion'}
                />
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                  {p.rank}
                </h3>
                <p
                  className={
                    'mt-2 text-sm leading-relaxed ' +
                    (p.accent ? 'text-parchment/85' : 'text-ink-soft')
                  }
                >
                  {p.text}
                </p>
                <span
                  className={
                    'mt-auto pt-5 font-mono text-[11px] tracking-widest uppercase ' +
                    (p.accent ? 'text-parchment/70' : 'text-ink/35')
                  }
                >
                  Certificate included
                </span>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {SPECIALS.map((s, i) => (
            <Reveal key={s.title} delay={0.15 + i * 0.08}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-ink/12 bg-parchment-deep p-6">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-ink text-parchment">
                  <Award size={16} strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="font-display font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
