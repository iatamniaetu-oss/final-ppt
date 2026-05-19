function GlassCard({ children, className = '', subtle = false }) {
  return (
    <div
      className={[
        'relative overflow-hidden rounded-[1.5rem] border backdrop-blur-xl',
        subtle
          ? 'border-white/10 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]'
          : 'border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.05))] shadow-emerald',
        className,
      ].join(' ')}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.1),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20" />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export default GlassCard
