import Link from 'next/link'
import { ArrowUpRight, Github } from 'lucide-react'

function Mark() {
  return (
    <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        d="M16 2.5 27.5 9.2v13.6L16 29.5 4.5 22.8V9.2L16 2.5Z"
        stroke="url(#mark-gold)"
        strokeWidth="1.4"
      />
      <path
        d="M16 8.2 22.4 12v8L16 23.8 9.6 20v-8L16 8.2Z"
        stroke="var(--accent-primary)"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <circle cx="16" cy="16" r="2.4" fill="var(--accent-primary)" />
      <defs>
        <linearGradient id="mark-gold" x1="4" y1="3" x2="28" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f7cf7c" />
          <stop offset="1" stopColor="#a8741f" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="glass mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-4 shadow-[0_18px_50px_-28px_rgba(0,0,0,0.95)] md:px-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Alchemy Docs home">
          <Mark />
          <span className="font-display text-[1.02rem] font-semibold tracking-tight text-foreground">
            Alchemy<span className="text-accent">.</span>
          </span>
          <span className="hidden rounded-md border border-border bg-white/[0.03] px-1.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted sm:inline-block">
            docs
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {[
            ['Frameworks', '#frameworks'],
            ['Method', '#method'],
            ['Features', '#features'],
            ['About', '#about'],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="rounded-lg px-3 py-2 text-[0.82rem] font-medium text-muted transition-colors hover:bg-white/[0.04] hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="https://github.com/SidhCodez/Alchemy-Docs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-muted transition-colors hover:border-border hover:bg-white/[0.04] hover:text-foreground"
          >
            <Github className="h-[1.05rem] w-[1.05rem]" />
          </Link>
          <a
            href="/docs/index.html"
            className="group inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-3.5 py-2 text-[0.82rem] font-semibold text-accent transition-colors hover:border-accent/50 hover:bg-accent/15"
          >
            Read docs
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </nav>
    </header>
  )
}
