import Link from 'next/link'
import { ArrowRight, Github, Sparkles } from 'lucide-react'
import CopyButton from './CopyButton'

const PROMPT = `# alchemy://hackathon/phase-02 — ARCHITECT
role: senior product engineer
objective: turn a weekend idea into a shippable demo
context:
  team: 3 builders · window: 36h
  stack: next.js · supabase · tailwind
constraints:
  - ship the core loop before polish
  - demo path must work offline
output:
  - architecture map
  - ordered build plan
  - risk register`

const stats = [
  ['20', 'Domains'],
  ['4', 'Phases'],
  ['80+', 'Prompts'],
  ['MIT', 'Licensed'],
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pt-40">
      <div className="shell">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <a
            href="/docs/index.html"
            className="group mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.035] py-1.5 pl-2 pr-3 text-[0.72rem] font-medium text-muted transition-colors hover:border-accent/40 hover:text-foreground"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-jade/10 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-jade">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-jade" />
              Live
            </span>
            Hackathon Alchemy v1.0 is out
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1 className="font-display text-[clamp(2.3rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.05em] text-foreground">
            <span className="block text-gradient-soft">The Ultimate Prompt Framework</span>
            <span className="block">
              for Builders{' '}
              <span className="relative inline-block whitespace-nowrap">
                <span className="text-gradient-gold">by Siddiq</span>
                <svg
                  className="absolute -bottom-1.5 left-0 h-[0.38em] w-full text-accent"
                  viewBox="0 0 220 18"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M3 13.5C48 5.5 118 3.5 217 8.5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                  <path
                    d="M10 17C64 11 136 9.5 208 12.5"
                    stroke="url(#underline-fade)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                  <defs>
                    <linearGradient id="underline-fade" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#e9b44c" />
                      <stop offset="1" stopColor="#e9b44c" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted md:text-lg">
            Structured, AI-ready prompt systems for hackathons, products, and careers. Stop
            guessing how to talk to AI — start building with a repeatable method.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <a href="/docs/index.html" className="btn-gold">
              <Sparkles className="h-4 w-4" />
              Explore Hackathon Alchemy
            </a>
            <Link
              href="https://github.com/SidhCodez/Alchemy-Docs"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </Link>
          </div>

          <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
            Open source · Copy-paste ready · Zero setup
          </p>
        </div>

        {/* Prompt console */}
        <div className="relative mx-auto mt-16 max-w-4xl md:mt-20">
          <div className="absolute inset-x-10 top-8 -z-10 h-3/4 rounded-[3rem] bg-accent/10 blur-[70px]" />
          <div className="noise gold-border overflow-hidden shadow-[0_50px_120px_-50px_rgba(0,0,0,0.95)]">
            <div className="flex items-center gap-3 border-b border-border/80 bg-white/[0.02] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
              </div>
              <div className="ml-2 flex overflow-hidden rounded-md border border-border bg-black/30 font-mono text-[0.68rem]">
                <span className="border-r border-border bg-white/[0.04] px-3 py-1.5 text-foreground">
                  architect.prompt
                </span>
                <span className="hidden px-3 py-1.5 text-faint sm:inline">alchemy.md</span>
                <span className="hidden px-3 py-1.5 text-faint md:inline">demo-script.md</span>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="hidden items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-jade" />
                    parsed
                </span>
                <CopyButton text={PROMPT} />
              </div>
            </div>

            <div className="grid gap-0 lg:grid-cols-[1fr_15rem]">
              <pre className="overflow-x-auto px-5 py-6 font-mono text-[0.72rem] leading-[1.9] text-[#c8c5bd] md:text-[0.8rem]">
                <code>
                  <span className="text-faint"># alchemy://hackathon/phase-02 — </span>
                  <span className="text-accent">ARCHITECT</span>{'\n'}
                  <span className="text-jade">role</span>
                  <span className="text-faint">:</span> senior product engineer{'\n'}
                  <span className="text-jade">objective</span>
                  <span className="text-faint">:</span> turn a weekend idea into a shippable demo{'\n'}
                  <span className="text-accent">context</span>
                  <span className="text-faint">:</span>
                  {'\n  '}
                  <span className="text-foreground/80">team</span>
                  <span className="text-faint">:</span> 3 builders{' '}
                  <span className="text-faint">·</span>{' '}
                  <span className="text-foreground/80">window</span>
                  <span className="text-faint">:</span> 36h{'\n  '}
                  <span className="text-foreground/80">stack</span>
                  <span className="text-faint">:</span> next.js · supabase · tailwind{'\n'}
                  <span className="text-accent">constraints</span>
                  <span className="text-faint">:</span>
                  {'\n  '}
                  <span className="text-faint">-</span> ship the core loop before polish{'\n  '}
                  <span className="text-faint">-</span> demo path must work offline{'\n'}
                  <span className="text-accent">output</span>
                  <span className="text-faint">:</span>
                  {'\n  '}
                  <span className="text-faint">-</span> architecture map{'\n  '}
                  <span className="text-faint">-</span> ordered build plan{'\n  '}
                  <span className="text-faint">-</span> risk register
                  <span className="animate-blink text-accent">▍</span>
                </code>
              </pre>

              <div className="hidden border-l border-border/80 bg-white/[0.015] p-5 lg:block">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-faint">
                  Output contract
                </p>
                <div className="mt-4 space-y-3">
                  {['Architecture map', 'Ordered build plan', 'Risk register'].map((item, i) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-jade/30 bg-jade/10 font-mono text-[0.55rem] text-jade">
                        {i + 1}
                      </span>
                      <span className="text-[0.78rem] leading-snug text-muted">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-lg border border-border bg-black/25 p-3">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-faint">
                    Phase
                  </p>
                  <p className="mt-1 font-display text-sm font-medium text-foreground">
                    02 / 04 · Architect
                  </p>
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-accent-deep to-accent" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 divide-border/70 overflow-hidden rounded-2xl border border-border bg-white/[0.015] sm:grid-cols-4 sm:divide-x">
          {stats.map(([value, label]) => (
            <div key={label} className="px-5 py-5 text-center">
              <div className="font-display text-2xl font-semibold tracking-tight text-foreground">
                {value}
              </div>
              <div className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-faint">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
