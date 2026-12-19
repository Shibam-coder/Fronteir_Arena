import { Check, X } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const ALLOWED = [
  'HTML, CSS, JavaScript — and React, Next.js, Vue, Angular or any frontend framework',
  'Tailwind CSS, UI libraries and open-source frontend libraries',
  'AI coding assistants and vibe-coding tools',
  'Design and prototyping tools',
  'Up to 3 submission attempts — the latest one is evaluated',
]

const NOT_ALLOWED = [
  'Backend development, databases or server-side applications',
  'Backend APIs or any backend-dependent functionality',
  'Teams — participation is strictly individual',
  'Plagiarism or direct copying of another participant’s work',
]

const CRITERIA = [
  { label: 'Functionality & User Experience', weight: 25 },
  { label: 'UI/UX & Design', weight: 20 },
  { label: 'Problem Understanding', weight: 15 },
  { label: 'Innovation & Creativity', weight: 15 },
  { label: 'Technical Implementation', weight: 15 },
  { label: 'Presentation & Demo', weight: 10 },
]

export function Rules() {
  return (
    <section id="rules" className="relative border-t border-ink/12 bg-ink py-20 text-parchment sm:py-28">
      <div className="container-page">
        <SectionHeading
          tone="dark"
          eyebrow="04 — Rules & Rubric"
          title="Play inside the lines. Win outside them."
          description="Frontend-only, individual, AI-friendly. Projects are evaluated by FAIE against a transparent rubric."
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-parchment/15 p-6 sm:p-7">
              <span className="eyebrow text-vermillion">Allowed</span>
              <ul className="mt-5 flex flex-col gap-3.5">
                {ALLOWED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-parchment/75">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-vermillion/15 text-vermillion">
                      <Check size={12} strokeWidth={2.6} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-parchment/15 p-6 sm:p-7">
              <span className="eyebrow text-parchment/40">Not allowed</span>
              <ul className="mt-5 flex flex-col gap-3.5">
                {NOT_ALLOWED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-parchment/75">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-parchment/10 text-parchment/50">
                      <X size={12} strokeWidth={2.6} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Rubric */}
        <Reveal delay={0.12}>
          <div className="mt-4 rounded-2xl border border-parchment/15 p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <span className="eyebrow text-vermillion">Evaluation rubric</span>
              <span className="font-mono text-[11px] text-parchment/40">Total · 100 pts</span>
            </div>
            <div className="mt-6 flex flex-col gap-4">
              {CRITERIA.map((c, i) => (
                <div key={c.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5">
                  <span className="text-sm text-parchment/80">{c.label}</span>
                  <span className="font-mono text-xs text-parchment/50">{c.weight}%</span>
                  <div className="col-span-2 h-1.5 overflow-hidden rounded-full bg-parchment/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-vermillion to-[#ff8a4d]"
                      style={{
                        width: `${c.weight * 3}%`,
                        transition: 'width 1s cubic-bezier(0.22,1,0.36,1)',
                        transitionDelay: `${i * 0.06}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
