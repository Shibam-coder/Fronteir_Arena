import { useCountUp } from '../../hooks/useCountUp'
import { Reveal } from '../ui/Reveal'

const STATS = [
  { value: 6, suffix: 'h', label: 'Build window', note: 'Non-stop sprint' },
  { value: 352, suffix: '', label: 'Registered solo', note: 'One builder each' },
  { value: 3, suffix: '×', label: 'Submit attempts', note: 'Latest counts' },
  { value: 100, suffix: 'pts', label: 'FAIE rubric', note: 'Open & transparent' },
]

function Stat({ value, suffix, label, note }: (typeof STATS)[number]) {
  const { ref, value: current } = useCountUp(value)

  return (
    <div className="flex flex-col gap-1 px-6 py-8 sm:px-8 sm:py-10">
      <span className="font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-none font-semibold tracking-tight text-ink">
        <span ref={ref}>{current}</span>
        <span className="text-vermillion">{suffix}</span>
      </span>
      <span className="mt-3 text-sm font-medium text-ink">{label}</span>
      <span className="font-mono text-[11px] tracking-wide text-ink/45 uppercase">{note}</span>
    </div>
  )
}

export function Stats() {
  return (
    <section aria-label="Challenge statistics" className="border-t border-ink/12 bg-parchment-deep">
      <div className="container-page">
        <Reveal>
          <div className="grid divide-y divide-ink/12 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {STATS.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
