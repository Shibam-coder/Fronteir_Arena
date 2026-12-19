import { Quote } from 'lucide-react'
import { Marquee } from '../ui/Marquee'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const VOICES = [
  { text: 'The problem statement was very interesting.', name: 'Ananya Walunjkar' },
  { text: 'Good evaluation (FAIE) system, nice experience.', name: 'Harsh Singh Jadon' },
  { text: 'Innovative problem statement.', name: 'Meer Armaan Asif' },
  { text: 'Everything was well organized.', name: 'Shyam Tripathi' },
  { text: 'Immediate evaluation — no waiting around.', name: 'Ritesh Vilas Ghorpade' },
  { text: 'It helped me train my frontend skills.', name: 'S Praveen Kumar' },
]

function VoiceCard({ text, name }: (typeof VOICES)[number]) {
  return (
    <figure className="flex w-[320px] shrink-0 flex-col gap-4 rounded-2xl border border-ink/12 bg-white/60 p-6 sm:w-[380px]">
      <Quote size={18} className="text-vermillion" strokeWidth={2.2} />
      <blockquote className="font-display text-[17px] leading-snug font-medium tracking-tight text-ink">
        “{text}”
      </blockquote>
      <figcaption className="mt-auto font-mono text-[11px] tracking-widest text-ink/45 uppercase">
        {name} · FA Participant
      </figcaption>
    </figure>
  )
}

export function Voices() {
  return (
    <section className="relative overflow-hidden border-t border-ink/12 py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Voices from the arena"
          title="Builders who shipped before."
          description="Feedback from participants of previous Frontend Arena challenges — evaluated transparently by FAIE."
        />
      </div>
      <Reveal>
        <div className="flex flex-col gap-4">
          <Marquee speed={36} fadeFrom="from-parchment/85">
            {VOICES.map((v) => (
              <VoiceCard key={v.name} {...v} />
            ))}
          </Marquee>
          <Marquee speed={30} reverse fadeFrom="from-parchment/85">
            {[...VOICES].reverse().map((v) => (
              <VoiceCard key={v.name} {...v} />
            ))}
          </Marquee>
        </div>
      </Reveal>
    </section>
  )
}
