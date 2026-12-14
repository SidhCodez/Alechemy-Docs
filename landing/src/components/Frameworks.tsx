import Link from 'next/link'
import { ArrowRight, ArrowUpRight, FlaskConical, Hammer, Sparkles } from 'lucide-react'
import Reveal from './Reveal'

const domains = [
  'AI / ML',
  'Web3',
  'Fintech',
  'HealthTech',
  'DevTools',
  'Climate',
  'Open Innovation',
  'EdTech',
]

const phases = ['Align', 'Architect', 'Assemble', 'Ascend']

function Sigil() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden
      className="h-full w-full text-accent"
    >
      <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.4" />
      <circle cx="100" cy="100" r="52" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.25" />
      <path d="M100 20v160M20 100h160" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.25" />
      <path
        d="M100 28 164 136H36L100 28Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.45"
      />
      <path
        d="M100 172 36 64h128L100 172Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.25"
      />
      <circle cx="100" cy="100" r="4" fill="currentColor" fillOpacity="0.7" />
    </svg>
  )
}

export default function Frameworks() {
  return (
    <section id="frameworks" className="relative py-24 md:py-32">
      <div className="shell">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-label justify-center">02 — Frameworks</span>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground md:text-5xl">
              Pick the framework that{' '}
              <span className="text-gradient-gold">fits the build.</span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Each framework is a complete, opinionated system — phases, prompts, blueprints, and
              demo scripts included.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* Live framework */}
          <Reveal className="lg:col-span-7">
            <article className="gold-border noise group relative flex h-full flex-col overflow-hidden p-7 md:p-9">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 opacity-[0.07] transition-opacity duration-500 group-hover:opacity-[0.13]">
                <Sigil />
              </div>

              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-jade/25 bg-jade/10 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-jade">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-jade" />
                  Live
                </span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-faint">
                  01 / hackathon
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <FlaskConical className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-[1.75rem]">
                    Hackathon Alchemy
                  </h3>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">
                    20 categories · 4 phases
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-md leading-relaxed text-muted">
                Structured prompts built for the 24–48 hour sprint: frame the problem, design the
                system, build the core loop, and polish the demo — in that order.
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {domains.map((d) => (
                  <span
                    key={d}
                    className="rounded-md border border-border bg-black/25 px-2 py-1 font-mono text-[0.62rem] text-muted"
                  >
                    {d}
                  </span>
                ))}
                <span className="rounded-md border border-border bg-black/25 px-2 py-1 font-mono text-[0.62rem] text-faint">
                  +12 more
                </span>
              </div>

              <div className="mt-auto pt-8">
                <div className="flex flex-wrap items-center gap-1.5">
                  {phases.map((phase, i) => (
                    <div key={phase} className="flex items-center gap-1.5">
                      <span className="rounded-md border border-border bg-white/[0.03] px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                        <span className="mr-1.5 text-accent">0{i + 1}</span>
                        {phase}
                      </span>
                      {i < phases.length - 1 && (
                        <ArrowRight className="h-3 w-3 text-faint" aria-hidden />
                      )}
                    </div>
                  ))}
                </div>

                <a
                  href="/docs/index.html"
                  className="btn-gold mt-7 w-full sm:w-auto"
                >
                  <Sparkles className="h-4 w-4" />
                  Read Hackathon Alchemy
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          </Reveal>

          {/* Coming soon */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <article className="panel noise relative flex h-full flex-col overflow-hidden border-dashed p-7 md:p-9">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 opacity-[0.04]">
                <Sigil />
              </div>

              <div className="flex items-center gap-2.5">
                <span className="rounded-full border border-border bg-white/[0.03] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                  In the lab
                </span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-faint">
                  02 / builder
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white/[0.03] text-muted">
                  <Hammer className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground/80 md:text-[1.75rem]">
                    Builder Alchemy
                  </h3>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">
                    Production · for solo builders
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-sm leading-relaxed text-muted">
                Production-ready prompt architectures for indie hackers, solo builders, and small
                startup teams shipping real products.
              </p>

              <div className="mt-6 space-y-2">
                {[
                  'Discovery → scoped spec',
                  'Architecture → build sequence',
                  'Launch → growth loops',
                ].map((item, i) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-lg border border-border/70 bg-black/20 px-3 py-2.5"
                  >
                    <span className="font-mono text-[0.58rem] text-faint">0{i + 1}</span>
                    <span className="text-[0.78rem] text-muted">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <Link
                  href="https://github.com/SidhCodez/Alchemy-Docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost w-full"
                >
                  Follow the build
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
