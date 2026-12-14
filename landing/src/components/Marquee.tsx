const items = [
  '20 domains',
  '4-phase prompts',
  'structured by design',
  'docs-as-code',
  'copy-paste ready',
  'AI-ready systems',
  'open source',
  'built for builders',
]

export default function Marquee() {
  return (
    <div className="relative border-y border-border bg-white/[0.012] py-4">
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {items.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center">
                  <span className="px-7 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                    {item}
                  </span>
                  <span className="text-accent/60">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
