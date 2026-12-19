import { Accordion } from '../ui/Accordion'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const FAQS = [
  {
    question: 'Who can participate?',
    answer:
      'The Frontier is open to undergraduate, postgraduate and engineering students, management students and freshers — individual participation only. Team participation is not allowed.',
  },
  {
    question: 'How long is the challenge?',
    answer:
      'Six hours, online, on 19 December 2026 from 12:30 AM EST. You receive the problem statement at kickoff and must design, develop, test and submit within the window.',
  },
  {
    question: 'What can I use to build?',
    answer:
      'Anything frontend: HTML, CSS, JavaScript, React, Next.js, Vue, Angular, Tailwind CSS, UI libraries, open-source libraries, AI coding assistants and design tools. Backend, databases and server-side functionality are prohibited.',
  },
  {
    question: 'How many times can I submit?',
    answer:
      'Maximum 3 submission attempts — the latest submission is considered for evaluation. Submit early, then refine.',
  },
  {
    question: 'How are projects evaluated?',
    answer:
      'Projects are evaluated using FAIE (Frontend Arena Intelligent Evaluation Engine) across functionality & UX (25%), UI/UX & design (20%), problem understanding (15%), innovation & creativity (15%), technical implementation (15%) and presentation & demo (10%).',
  },
  {
    question: 'Is there a prize for great design?',
    answer:
      'Yes — Outstanding UI/UX Design and Outstanding Frontend Development awards can qualify for a 1–2 month unpaid internship at Frontend Arena, alongside certificates for winners, runners-up, top-10 finalists and all participants.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="relative border-t border-ink/12 py-20 sm:py-28">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="05 — FAQ"
              title={
                <>
                  Questions before
                  <br />
                  you <span className="text-vermillion">set out</span>.
                </>
              }
              description="Everything you need to know before the clock starts. More details live on the official event page."
            />
          </div>
          <Reveal>
            <Accordion items={FAQS} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
