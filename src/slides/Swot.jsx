import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { getPageContent } from '../data/content'

const page = getPageContent('swot')

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0,  filter: 'blur(0px)' },
  transition: { duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] },
})

/* Indicator icons per quadrant */
const INDICATORS = {
  strengths:    { symbol: '↑', rotate: 0   },
  opportunities:{ symbol: '◆', rotate: 0   },
  weaknesses:   { symbol: '↓', rotate: 0   },
  threats:      { symbol: '⚡', rotate: 0  },
}

/* ── Single SWOT quadrant card ──────────────────────────── */
function SwotCard({ delay, onFocusEnd, onFocusStart, onPointerDown, quadrant, stateName }) {
  const cardMotionStates = {
    normal: { scale: 1, opacity: 1, filter: 'blur(0px)', zIndex: 1 },
    focused: { scale: 1.075, opacity: 1, filter: 'blur(0px)', zIndex: 20, boxShadow: '0 28px 86px rgba(120, 245, 189, 0.16)' },
    locked: {
      scale: 1.09,
      opacity: 1,
      filter: 'blur(0px)',
      zIndex: 24,
      boxShadow: '0 32px 100px rgba(120, 245, 189, 0.18), 0 0 0 1px rgba(120, 245, 189, 0.14), inset 0 1px 0 rgba(255,255,255,0.06)',
    },
    dimmed: { scale: 0.985, opacity: 0.34, filter: 'blur(2.5px)', zIndex: 0 },
  }
  const motionState = cardMotionStates[stateName ?? 'normal'] ?? cardMotionStates.normal
  const baseFade = fadeUp(delay)
  const ind = INDICATORS[quadrant.id] ?? { symbol: '·' }

  return (
    <motion.div
      initial={baseFade.initial}
      animate={{ ...baseFade.animate, ...motionState }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-1 cursor-pointer flex-col overflow-hidden rounded-2xl p-4 xl:p-5"
      style={{ background: quadrant.bg, border: `1px solid ${quadrant.border}` }}
      dir="rtl"
      onMouseEnter={onFocusStart}
      onMouseLeave={onFocusEnd}
      onPointerDown={onPointerDown}
      onPointerEnter={onFocusStart}
      onPointerLeave={onFocusEnd}
      whileHover={stateName === 'normal' ? { scale: 1.06, y: -3 } : undefined}
    >
      {/* Corner glow */}
      <div className="pointer-events-none absolute -left-5 -top-5 h-20 w-20 rounded-full"
           style={{ background: quadrant.glow, filter: 'blur(18px)' }} />

      {/* Header row */}
      <div className="relative mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Symbol badge */}
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[0.82rem] font-black"
               style={{ background: `${quadrant.accent}18`, border: `1px solid ${quadrant.accent}30`, color: quadrant.accent }}>
            {ind.symbol}
          </div>
          {/* Arabic title */}
          <p className="arabic text-[1rem] font-black text-safarii-ivory/94 xl:text-[1.08rem]">{quadrant.labelAr}</p>
        </div>
        {/* English label tag */}
        <span className="rounded-lg px-1.5 py-0.5 font-mono text-[0.52rem] font-bold tracking-widest uppercase"
              style={{ background: `${quadrant.accent}12`, color: quadrant.accent, border: `1px solid ${quadrant.accent}22` }}>
          {quadrant.label}
        </span>
      </div>

      {/* Points */}
      <div className="relative flex flex-col gap-1.5">
        {quadrant.points.map((pt, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: delay + 0.08 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-start gap-2"
          >
            <span className="mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: quadrant.accent + 'bb' }} />
            <span className="arabic text-[0.86rem] font-semibold leading-snug text-safarii-ivory/84 xl:text-[0.92rem]">{pt}</span>
          </motion.div>
        ))}
      </div>

      {/* Bottom accent line */}
      <motion.div className="absolute bottom-0 right-0 h-[1.5px] rounded-full"
        style={{ background: `linear-gradient(to left, ${quadrant.accent}, transparent)` }}
        initial={{ width: 0 }} animate={{ width: '55%' }}
        transition={{ duration: 0.8, delay: delay + 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  )
}

/* ════════════════════════════════════════════════════════
   SWOT SLIDE
════════════════════════════════════════════════════════ */
function Swot() {
  const [strengths, weaknesses, opportunities, threats] = page.quadrants
  const quadrants = [strengths, opportunities, weaknesses, threats]
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [lockedIndex, setLockedIndex] = useState(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setHoveredIndex(null)
        setLockedIndex(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const focusIndex = lockedIndex ?? hoveredIndex

  const focusHandlers = (index) => {
    const isFocused = focusIndex === index
    const isDimmed = focusIndex !== null && !isFocused
    const isLocked = lockedIndex === index
    const stateName = isLocked ? 'locked' : isFocused ? 'focused' : isDimmed ? 'dimmed' : 'normal'

    return {
      stateName,
      onFocusStart: () => {
        if (lockedIndex === null) setHoveredIndex(index)
      },
      onFocusEnd: () => {
        if (lockedIndex === null) setHoveredIndex(null)
      },
      onPointerDown: (event) => {
        event.stopPropagation()
        setLockedIndex((current) => (current === index ? null : index))
        setHoveredIndex(index)
      },
    }
  }

  return (
    <div className="deck-slide overflow-hidden" dir="rtl" onClick={(event) => {
      if (event.target === event.currentTarget) {
        setHoveredIndex(null)
        setLockedIndex(null)
      }
    }}>

      {/* Background */}
      <div className="pointer-events-none absolute inset-0" style={{
        background:
          'radial-gradient(ellipse 48% 48% at 20% 28%, rgba(74,222,128,0.06)  0%, transparent 100%),' +
          'radial-gradient(ellipse 42% 42% at 78% 72%, rgba(248,113,113,0.05) 0%, transparent 100%),' +
          'radial-gradient(ellipse 38% 38% at 78% 28%, rgba(96,165,250,0.05)  0%, transparent 100%)',
      }} />
      {focusIndex !== null ? (
        <div className="pointer-events-none absolute inset-0 bg-black/35 backdrop-blur-[2px]" />
      ) : null}

      <div className="relative z-10 flex h-full flex-col px-10 py-5 xl:px-14 xl:py-6">

        {/* ── HEADER ── */}
        <motion.div {...fadeUp(0)} className="mb-3">
          <div className="ml-auto w-fit max-w-2xl text-right">
            <span className="eyebrow-chip mb-2 inline-block">{page.header.eyebrow}</span>
            <h1 className="arabic text-xl font-black text-safarii-ivory xl:text-2xl">{page.header.title}</h1>
            <p className="arabic mt-1.5 max-w-2xl text-right text-[0.76rem] leading-relaxed text-safarii-smoke/64">{page.header.context}</p>
          </div>
          <motion.div animate={{ scaleX:1, opacity:1 }} initial={{ scaleX:0, opacity:0 }}
            className="mt-2.5 origin-right"
            style={{ height:1, background:'linear-gradient(to left, rgba(120,245,189,0.45), transparent)' }}
            transition={{ duration:0.7, delay:0.05 }} />
        </motion.div>

        {/* ── 2×2 SWOT GRID ── */}
        <div className="flex min-h-0 flex-1 gap-3">

          {/* Left col: Strengths + Opportunities */}
          <div className="flex flex-1 flex-col gap-3">
            <SwotCard quadrant={quadrants[0]} delay={0.08} {...focusHandlers(0)} />
            <SwotCard quadrant={quadrants[1]} delay={0.20} {...focusHandlers(1)} />
          </div>

          {/* Center divider */}
          <div className="flex flex-col items-center gap-2 py-2">
            <div className="flex-1 w-px bg-white/[0.06]" />
            <div className="rounded-full px-2 py-1 font-mono text-[0.52rem] font-bold tracking-widest text-white/28 uppercase"
                 style={{ border:'1px solid rgba(255,255,255,0.06)', background:'rgba(255,255,255,0.02)' }}>
              SWOT
            </div>
            <div className="flex-1 w-px bg-white/[0.06]" />
          </div>

          {/* Right col: Weaknesses + Threats */}
          <div className="flex flex-1 flex-col gap-3">
            <SwotCard quadrant={quadrants[2]} delay={0.14} {...focusHandlers(2)} />
            <SwotCard quadrant={quadrants[3]} delay={0.26} {...focusHandlers(3)} />
          </div>

        </div>

        {/* ── FOOTER ── */}
        <motion.div {...fadeUp(0.52)}
          className="mt-3 flex items-center justify-center gap-3 rounded-2xl border border-safarii-mint/10 px-5 py-2"
          style={{ background:'rgba(15,61,46,0.28)', backdropFilter:'blur(8px)' }}>
          <span className="h-1.5 w-1.5 rounded-full bg-safarii-mint/60 shrink-0" />
          <p className="arabic text-center text-[0.72rem] leading-relaxed text-safarii-ivory/66">{page.message}</p>
          <span className="h-1.5 w-1.5 rounded-full bg-safarii-mint/60 shrink-0" />
        </motion.div>

      </div>
    </div>
  )
}

export default Swot
