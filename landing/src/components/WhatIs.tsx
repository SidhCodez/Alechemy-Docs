import { ArrowRight, Command, FileCode2, Layers3, Search, Terminal } from 'lucide-react'
import Reveal from './Reveal'

export default function WhatIs() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="shell">
        <Reveal>
          <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <span className="section-label">01 — The idea</span>
              <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground md:text-5xl">
                Prompting shouldn&apos;t be{' '}
                <span className="text-gradient-gold">improvised.</span>
              </h2>
            </div>
            <p className="max-w-xl text-pretty leading-relaxed text-muted lg:justify-self-end">
              Alchemy Docs turns raw prompt engineering into a navigable, searchable library of
              structured artifacts. Every framework is a repeatable method — not a pile of clever
              one-liners.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* Manifesto */}
          <Reveal className="lg:col-span-8">
            <article className="panel panel-hover noise flex h-full flex-col justify-between overflow-hidden p-7 md:p-9">
              <div>
                <div className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                  <Terminal className="h-3.5 w-3.5 text-accent" />
                  the method
                </div>
                <h3 className="mt-5 max-w-lg font-display text-2xl font-semibold leading-snug tracking-tight text-foreground md:text-[1.7rem]">
                  A repeatable path from a blank page to a shipped demo.
                </h3>
                <p className="mt-3 max-w-xl text-[0.92rem] leading-relaxed text-muted">
                  Instead of asking AI for everything at once, each phase narrows the problem,
                  locks the constraints, and produces a concrete artifact you can build against.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                {['Raw idea', 'Structured prompt', 'Working demo'].map((step, i) => (
                  <div key={step} className="flex items-center gap-3">
                    <span
                      className={`rounded-lg border px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] ${
                        i === 1
                          ? 'border-accent/35 bg-accent/10 text-accent'
                          : 'border-border bg-black/25 text-muted'
                      }`}
                    >
                      {step}
                    </span>
                    {i < 2 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-faint" />}
                  </div>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-3 border-t border-border pt-5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-faint">
                <span className="h-1.5 w-1.5 rounded-full bg-jade" />
                Versioned · searchable · copy-paste ready
              </div>
            </article>
          </Reveal>

          {/* Search */}
          <Reveal delay={0.08} className="lg:col-span-4">
            <article className="panel panel-hover flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-black/25 text-accent">
                  <Search className="h-4 w-4" />
                </span>
                <span className="flex items-center gap-1 rounded-md border border-border bg-black/25 px-2 py-1 font-mono text-[0.6rem] text-faint">
                  <Command className="h-2.5 w-2.5" /> K
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-foreground">
                Find it in a keystroke
              </h3>
              <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">
                Instant client-side search across every prompt, phase, and layer.
              </p>

              <div className="mt-5 rounded-xl border border-border bg-black/30 p-2.5">
                <div className="flex items-center gap-2 rounded-lg border border-border bg-white/[0.03] px-2.5 py-2">
                  <Search className="h-3 w-3 text-faint" />
                  <span className="font-mono text-[0.72rem] text-foreground">phase 02</span>
                  <span className="animate-blink ml-0.5 h-3 w-px bg-accent" />
                </div>
                <div className="mt-2 space-y-1">
                  {[
                    ['Phase 02 — Architect', 'hackathon-alchemy'],
                    ['Architect · SYSTEM_DESIGN', 'layer-1'],
                    ['Architecture map template', 'blueprints'],
                  ].map(([name, meta], i) => (
                    <div
                      key={name}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${
                        i === 0 ? 'bg-accent/[0.08]' : ''
                      }`}
                    >
                      <span className={`text-[0.72rem] ${i === 0 ? 'text-accent' : 'text-muted'}`}>
                        {name}
                      </span>
                      <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-faint">
                        {meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Docs as code */}
          <Reveal delay={0.04} className="lg:col-span-4">
            <article className="panel panel-hover flex h-full flex-col p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-black/25 text-accent">
                <FileCode2 className="h-4 w-4" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-foreground">
                Docs-as-code
              </h3>
              <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">
                Built with mdBook. Version-controlled, auto-deploying, and fast by default.
              </p>
              <div className="mt-5 rounded-lg border border-border bg-black/30 px-3.5 py-3 font-mono text-[0.65rem] leading-[1.9]">
                <div className="text-faint">
                  <span className="text-jade">$</span> npm run build
                </div>
                <div className="text-muted">
                  <span className="text-jade">✓</span> docs compiled
                </div>
                <div className="text-muted">
                  <span className="text-jade">✓</span> search index
                </div>
                <div className="text-accent">
                  <span className="text-jade">✓</span> deployed in 0.8s
                </div>
              </div>
            </article>
          </Reveal>

          {/* Structured by design */}
          <Reveal delay={0.08} className="lg:col-span-4">
            <article className="panel panel-hover flex h-full flex-col p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-black/25 text-accent">
                <Layers3 className="h-4 w-4" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-foreground">
                Structured by design
              </h3>
              <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">
                Four layers every prompt shares: role, context, constraints, output.
              </p>
              <div className="mt-5 space-y-1.5">
                {[
                  ['01', 'Role'],
                  ['02', 'Context'],
                  ['03', 'Constraints'],
                  ['04', 'Output contract'],
                ].map(([n, label]) => (
                  <div
                    key={n}
                    className="flex items-center gap-2.5 rounded-md border border-border bg-black/20 px-2.5 py-1.5"
                  >
                    <span className="font-mono text-[0.58rem] text-accent">{n}</span>
                    <span className="text-[0.72rem] text-muted">{label}</span>
                    <span className="ml-auto h-px w-5 bg-border-strong" />
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Open source */}
          <Reveal delay={0.12} className="lg:col-span-4">
            <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-jade/20 bg-gradient-to-b from-jade/[0.07] to-transparent p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-jade/25 bg-jade/10 text-jade">
                <Terminal className="h-4 w-4" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-foreground">
                Open by default
              </h3>
              <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">
                MIT licensed and open on GitHub. Fork it, extend it, ship with it.
              </p>
              <div className="mt-auto pt-6">
                <div className="font-display text-4xl font-semibold tracking-tight text-jade">
                  MIT
                </div>
                <div className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-faint">
                  free forever
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
