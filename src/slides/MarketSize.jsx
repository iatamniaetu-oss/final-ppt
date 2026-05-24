import { motion } from 'framer-motion'
import { getPageContent } from '../data/content'

const page = getPageContent('market-size')

const STAT_COLORS = {
  mint:   { accent: '#4ade80', bg: 'rgba(74,222,128,0.07)',  border: 'rgba(74,222,128,0.18)'  },
  blue:   { accent: '#60a5fa', bg: 'rgba(96,165,250,0.07)',  border: 'rgba(96,165,250,0.18)'  },
  purple: { accent: '#a78bfa', bg: 'rgba(167,139,250,0.07)', border: 'rgba(167,139,250,0.18)' },
  gold:   { accent: '#fbbf24', bg: 'rgba(251,191,36,0.07)',  border: 'rgba(251,191,36,0.18)'  },
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0,  filter: 'blur(0px)' },
  transition: { duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] },
})

/* ── Market Funnel ───────────────────────────────────────── */
function MarketFunnel() {
  const widths = ['100%', '72%', '46%']
  return (
    <div className="flex flex-col items-center gap-1.5 w-full">
      {page.funnel.map((f, i) => (
        <motion.div
          key={f.level}
          {...fadeUp(0.22 + i * 0.12)}
          className="flex items-center gap-3 rounded-2xl px-4 py-2.5 transition-all"
          style={{
            width: widths[i],
            background: f.color,
            border: `1px solid ${f.border}`,
            backdropFilter: 'blur(8px)',
          }}
        >
          {/* Level badge */}
          <span className="shrink-0 rounded-xl px-2 py-0.5 font-mono text-[0.46rem] font-black tracking-widest text-white/80 uppercase"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
            {f.level}
          </span>
          {/* Label */}
          <span className="arabic text-[0.64rem] font-bold text-safarii-ivory/85 shrink-0">
            {f.labelAr}
          </span>
          <span className="h-3 w-px bg-white/15 shrink-0" />
          {/* Desc */}
          <span className="arabic text-[0.56rem] text-safarii-smoke/65 min-w-0">
            {f.desc}
          </span>
        </motion.div>
      ))}
      {/* Flow arrows between levels */}
      {[0,1].map(i => (
        <motion.div key={i} {...fadeUp(0.32 + i * 0.12)}
          className="flex h-3 items-center justify-center"
          style={{ width: i === 0 ? '72%' : '46%' }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v9M2 7l4 4 4-4" stroke="rgba(120,245,189,0.35)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      ))}
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   MARKET SIZE SLIDE
════════════════════════════════════════════════════════ */
function MarketSize() {
  return (
    <div className="deck-slide overflow-hidden" dir="rtl">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0" style={{
        background:
          'radial-gradient(ellipse 55% 50% at 80% 30%, rgba(74,222,128,0.06)  0%, transparent 100%),' +
          'radial-gradient(ellipse 45% 50% at 15% 70%, rgba(96,165,250,0.05)  0%, transparent 100%)',
      }} />

      <div className="relative z-10 flex h-full flex-col px-10 py-5 xl:px-14 xl:py-6">

        {/* ── HEADER ── */}
        <motion.div {...fadeUp(0)} className="mb-4">
          <div className="ml-auto w-fit max-w-2xl text-right">
            <span className="eyebrow-chip mb-2 inline-block">{page.header.eyebrow}</span>
            <h1 className="arabic text-xl font-black text-safarii-ivory xl:text-2xl">{page.header.title}</h1>
            <p className="arabic mt-1.5 max-w-2xl text-right text-[0.6rem] leading-relaxed text-safarii-smoke/55">{page.header.subtitle}</p>
          </div>
          <motion.div animate={{ scaleX:1, opacity:1 }} initial={{ scaleX:0, opacity:0 }}
            className="mt-2.5 origin-right"
            style={{ height:1, background:'linear-gradient(to left, rgba(120,245,189,0.45), transparent)' }}
            transition={{ duration:0.7, delay:0.05, ease:[0.16,1,0.3,1] }} />
        </motion.div>

        {/* ── BODY: Stats left + Funnel right ── */}
        <div className="flex min-h-0 flex-1 gap-6">

          {/* ── LEFT: 4 stat cards ── */}
          <div className="flex flex-col gap-2.5 w-[38%] shrink-0">
            <motion.p {...fadeUp(0.08)} className="arabic text-[0.52rem] font-bold tracking-widest text-safarii-mint/45 uppercase mb-1">
              مؤشرات السوق
            </motion.p>
            {page.stats.map((s, i) => {
              const c = STAT_COLORS[s.color] ?? STAT_COLORS.mint
              return (
                <motion.div
                  key={s.label} {...fadeUp(0.10 + i * 0.08)}
                  className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-0"
                  style={{ background: c.bg, border: `1px solid ${c.border}` }}
                >
                  <div>
                    <p className="font-mono text-[1.6rem] font-black leading-none" style={{ color: c.accent }}>
                      {s.value}
                    </p>
                    <p className="arabic mt-0.5 text-[0.62rem] font-semibold text-safarii-ivory/82">{s.label}</p>
                    <p className="arabic text-[0.5rem] text-safarii-smoke/50">{s.sub}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* ── RIGHT: Funnel ── */}
          <div className="flex flex-1 flex-col justify-center gap-0">
            <motion.p {...fadeUp(0.08)} className="arabic text-[0.52rem] font-bold tracking-widest text-safarii-mint/45 uppercase mb-3">
              Market Funnel — TAM › SAM › SOM
            </motion.p>
            <MarketFunnel />
          </div>

        </div>

        {/* ── FOOTER MESSAGE ── */}
        <motion.div {...fadeUp(0.58)}
          className="mt-3 flex items-center justify-center gap-3 rounded-2xl border border-safarii-mint/10 px-5 py-2"
          style={{ background:'rgba(15,61,46,0.28)', backdropFilter:'blur(8px)' }}>
          <span className="h-1.5 w-1.5 rounded-full bg-safarii-mint/60 shrink-0" />
          <p className="arabic text-center text-[0.58rem] leading-relaxed text-safarii-ivory/60">{page.message}</p>
          <span className="h-1.5 w-1.5 rounded-full bg-safarii-mint/60 shrink-0" />
        </motion.div>

      </div>
    </div>
  )
}

export default MarketSize
