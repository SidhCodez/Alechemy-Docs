import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

const steps = [
  {
    n: '01',
    name: 'Align',
    title: 'Frame the real problem',
    body: 'Turn a vague hackathon idea into a sharp problem statement, a target user, and one success metric worth demoing.',
    output: 'problem statement · success metric',
  },
  {
    n: '02',
    name: 'Architect',
    title: 'Design before you build',
    body: 'Map the system, choose the smallest viable stack, and produce an ordered build plan before a single line of code.',
    output: 'system map · data model · build order',
  },
  {
    n: '03',
    name: 'Assemble',
    title: 'Ship the core loop',
    body: 'Build the one path that proves the idea. Cut everything that does not serve the demo, then make that path unbreakable.',
    output: 'working demo path · seeded data',
  },
  {
    n: '04',
    name: 'Ascend',
    title: 'Make the demo land',
    body: 'Write the narrative, rehearse the flow, and polish the surface. Judges remember the story and the last ten seconds.',
    output: 'demo script · polish pass',
  },
]

export default function HowItWorks() {
  return (
    <section id="method" className="relative border-y border-border bg-white/[0.012] py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="section-label">03 — The method</span>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground md:text-5xl">
                Four phases.
                <br />
                <span className="text-gradient-gold">One direction.</span>
              </h2>
              <p className="mt-5 max-w-sm leading-relaxed text-muted">
                The alchemy is in the order. Each phase produces an artifact the next one can trust,
                so momentum never turns into chaos.
              </p>

              <div className="mt-8 rounded-xl border border-border bg-black/25 p-4">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-faint">
                  The invariant
                </p>
                <p className="mt-2 font-mono text-[0.78rem] leading-relaxed text-muted">
                  <span className="text-accent">input</span> → scoped artifact →{' '}
                  <span className="text-jade">output</span>
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-accent-deep via-accent to-jade" />
                </div>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-faint">
                  repeatable
                </span>
              </div>
            </Reveal>
          </div>

          <div>
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.06}>
                <div className="group relative flex gap-5 border-t border-border py-7 transition-colors last:border-b md:gap-8">
                  <div className="select-none pt-0.5 font-display text-3xl font-medium tracking-tight text-faint/70 transition-colors group-hover:text-accent md:text-4xl">
                    {step.n}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                        {step.title}
                      </h3>
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-accent/80">
                        / {step.name}
                      </span>
                    </div>
                    <p className="mt-2 max-w-lg text-[0.9rem] leading-relaxed text-muted">
                      {step.body}
                    </p>
                    <div className="mt-4 flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-faint">
                      <ArrowUpRight className="h-3 w-3 text-jade/70" />
                      {step.output}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
