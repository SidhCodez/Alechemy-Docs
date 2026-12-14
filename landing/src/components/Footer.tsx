import Link from 'next/link'
import { Github, Linkedin, ArrowUpRight } from 'lucide-react'

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Frameworks', href: '#frameworks' },
      { label: 'The method', href: '#method' },
      { label: 'Features', href: '#features' },
      { label: 'About', href: '#about' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs/index.html' },
      { label: 'Hackathon Alchemy', href: '/docs/index.html' },
      { label: 'Source code', href: 'https://github.com/SidhCodez/Alchemy-Docs', external: true },
      { label: 'Blueprints', href: '/docs/index.html' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-black/30">
      <div className="shell">
        <div className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 font-display text-sm font-bold text-accent">
                A
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-foreground">
                Alchemy<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[0.85rem] leading-relaxed text-muted">
              Structured, AI-ready prompt systems for builders. Docs as a product — open,
              searchable, and copy-paste ready.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <Link
                href="https://github.com/SidhCodez/Alchemy-Docs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Github className="h-4 w-4" />
              </Link>
              <Link
                href="https://linkedin.com/in/SidhCodez"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                href="https://github.com/SidhCodez/Alchemy-Docs"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                Star <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      {...(link.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="text-[0.85rem] text-muted transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-faint">
              The author
            </h4>
            <p className="mt-4 text-[0.85rem] leading-relaxed text-muted">
              Designed, written, and maintained by{' '}
              <span className="font-medium text-foreground">Siddiq</span>.
            </p>
            <a
              href="/docs/index.html"
              className="mt-4 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-accent hover:text-accent-hover"
            >
              Read the docs <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 md:flex-row">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">
            © {new Date().getFullYear()} Alchemy Docs · Built by Siddiq
          </p>
          <div className="flex items-center gap-4 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-jade" />
              v1.0 live
            </span>
            <span>MIT</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
