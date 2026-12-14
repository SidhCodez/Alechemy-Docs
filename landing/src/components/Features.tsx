import {
  Search,
  MoonStar,
  ClipboardCheck,
  BookOpen,
  Layers3,
  Github,
} from 'lucide-react'
import Reveal from './Reveal'

const features = [
  {
    icon: Search,
    title: 'Instant search',
    desc: 'Every prompt, phase, and layer indexed client-side. Hit ⌘K and jump straight to what you need.',
  },
  {
    icon: MoonStar,
    title: 'Dark by default',
    desc: 'A low-glare reading surface built for long build sessions and late-night hackathons.',
  },
  {
    icon: ClipboardCheck,
    title: 'Copy-paste ready',
    desc: 'One-click copy blocks for every prompt. No reformatting, no missing context, no cleanup.',
  },
  {
    icon: BookOpen,
    title: 'mdBook powered',
    desc: 'Static, fast, and portable. Docs compile to plain HTML you can host anywhere.',
  },
  {
    icon: Layers3,
    title: 'Multi-framework',
    desc: 'A scalable architecture designed to host every Alchemy framework under one roof.',
  },
  {
    icon: Github,
    title: 'Open source',
    desc: 'MIT licensed and built in public. Fork the docs, add a framework, or steal the structure.',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="shell">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-border pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="section-label">04 — The toolkit</span>
              <h2 className="mt-5 max-w-lg font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground md:text-5xl">
                Small details. <span className="text-gradient-gold">Serious leverage.</span>
              </h2>
            </div>
            <p className="max-w-sm text-[0.92rem] leading-relaxed text-muted md:text-right">
              Everything around the prompts is designed to keep you in flow — searching, copying,
              building.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 0.05}>
              <article className="panel panel-hover group h-full p-6">
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-black/25 text-accent transition-colors group-hover:border-accent/35 group-hover:bg-accent/10">
                    <feature.icon className="h-[1.15rem] w-[1.15rem]" />
                  </span>
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-faint">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{feature.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
