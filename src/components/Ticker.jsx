export default function Ticker() {
  const items = [
    { text: '[System Status: Online]', className: '' },
    { text: 'Coffee Level: 84%', className: 'text-secondary-fixed-dim' },
    { text: 'Active Nodes: 12', className: '' },
    { text: 'Models Training: 3', className: 'text-primary-fixed-dim' },
    { text: 'Cricket Matches Tracked: 1,402', className: '' },
    { text: 'Compute Used: 0.12s', className: 'text-secondary-fixed-dim' },
  ]

  return (
    <div className="fixed top-0 w-full z-[60] bg-on-surface text-surface h-8 flex items-center overflow-hidden border-b border-surface-variant/20">
      <div className="flex whitespace-nowrap animate-ticker font-meta-code text-[11px] tracking-widest uppercase">
        {/* Double content for seamless loop */}
        {[0, 1].map((set) => (
          <div key={set} className="flex gap-12 px-6">
            {items.map((item, i) => (
              <span key={i} className={item.className}>{item.text}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
