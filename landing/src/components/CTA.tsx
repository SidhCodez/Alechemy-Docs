import Link from 'next/link'
import { ArrowRight, Github, Sparkles } from 'lucide-react'
import Reveal from './Reveal'

export default function CTA() {
  return (
    <section className="relative pb-24 pt-8 md:pb-32">
      <div className="shell">
        <Reveal>
          <div className="gold-border noise relative overflow-hidden px-6 py-14 text-center md:px-12 md:py-20">
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-[24rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(233,180,76,0.22) 0%, rgba(233,180,76,0.04) 45%, transparent 70%)',
                filter: 'blur(30px)',
              }}
            />

            <span className="eyebrow justify-center">
              <Sparkles className="h-3.5 w-3.5" />
              The next build starts here
            </span>

            <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-foreground md:text-6xl">
              Stop guessing.
              <br />
              <span className="text-gradient-gold">Start transmuting.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
              Open the docs, pick a framework, and turn your next idea into something people can
              actually click.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="/docs/index.html" className="btn-gold">
                Open the docs
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="https://github.com/SidhCodez/Alchemy-Docs"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Github className="h-4 w-4" />
                Star on GitHub
              </Link>
            </div>

            <p className="mt-6 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-faint">
              No account · No setup · MIT licensed
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
