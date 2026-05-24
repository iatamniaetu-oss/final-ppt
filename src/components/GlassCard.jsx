/**
 * GlassCard — spatial VisionOS-style surface
 * variant: 'default' | 'subtle' | 'mint' | 'gold'
 */
function GlassCard({ children, className = '', variant = 'default' }) {
  const variantClass = {
    default: 'glass-panel',
    subtle: 'glass-panel--subtle',
    mint: 'glass-panel--mint',
    gold: 'glass-panel--gold',
  }[variant] ?? 'glass-panel'

  return (
    <div className={[variantClass, className].filter(Boolean).join(' ')}>
      {/* Inner highlight shimmer */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export default GlassCard
