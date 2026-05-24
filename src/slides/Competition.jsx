import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { getPageContent } from '../data/content'

const page = getPageContent('competition')

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0,  filter: 'blur(0px)' },
  transition: { duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] },
})

/* ════════════════════════════════════════════════════════
   COMPETITION SLIDE
════════════════════════════════════════════════════════ */
function Competition() {
  const { features, competitors, matrix } = page.comparison

  return (
    <div className="deck-slide overflow-hidden" dir="rtl">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0" style={{
        background:
          'radial-gradient(ellipse 50% 50% at 10% 50%, rgba(239,68,68,0.05)   0%, transparent 100%),' +
          'radial-gradient(ellipse 50% 50% at 90% 50%, rgba(74,222,128,0.055) 0%, transparent 100%)',
      }} />

      <div className="relative z-10 flex h-full flex-col px-10 py-5 xl:px-14 xl:py-6">

        {/* ── HEADER ── */}
        <motion.div {...fadeUp(0)} className="mb-3">
          <div className="ml-auto w-fit max-w-2xl text-right">
            <span className="eyebrow-chip mb-2 inline-block">{page.header.eyebrow}</span>
            <h1 className="arabic text-xl font-black text-safarii-ivory xl:text-2xl">{page.header.title}</h1>
            <p className="arabic mt-1.5 max-w-2xl text-right text-[0.6rem] leading-relaxed text-safarii-smoke/55">{page.header.subtitle}</p>
          </div>
          <motion.div animate={{ scaleX:1, opacity:1 }} initial={{ scaleX:0, opacity:0 }}
            className="mt-2.5 origin-right"
            style={{ height:1, background:'linear-gradient(to left, rgba(120,245,189,0.45), transparent)' }}
            transition={{ duration:0.7, delay:0.05 }} />
        </motion.div>

        {/* ── BODY ── */}
        <div className="flex min-h-0 flex-1 gap-5">

          {/* ── LEFT: Competitor cards ── */}
          <div className="flex w-[36%] shrink-0 flex-col gap-2">
            <motion.p {...fadeUp(0.06)} className="arabic text-[0.5rem] font-bold tracking-widest text-safarii-mint/40 uppercase">
              المنافسون
            </motion.p>
            {page.competitors.map((comp, i) => (
              <motion.div key={comp.name} {...fadeUp(0.10 + i * 0.08)}
                className="flex flex-1 flex-col justify-center rounded-2xl px-3.5 py-2.5"
                style={{ background: comp.color, border: `1px solid ${comp.border}` }}>
                {/* Type tag */}
                <span className="mb-1 inline-block rounded-lg px-1.5 py-0.5 font-mono text-[0.38rem] font-semibold tracking-wider"
                      style={{ background:`${comp.accent}15`, color:comp.accent, border:`1px solid ${comp.accent}28` }}>
                  {comp.typeLabel}
                </span>
                <p className="arabic text-[0.68rem] font-bold text-safarii-ivory/90 leading-snug">{comp.name}</p>
                {/* Strengths */}
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {comp.strengths.map(s => (
                    <span key={s} className="arabic rounded-md px-1.5 py-0.5 text-[0.44rem] text-safarii-smoke/60"
                          style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)' }}>
                      {s}
                    </span>
                  ))}
                </div>
                {/* Gap */}
                <p className="arabic mt-1.5 text-[0.5rem] leading-relaxed" style={{ color: `${comp.accent}90` }}>
                  ← {comp.gap}
                </p>
              </motion.div>
            ))}
          </div>

          {/* ── RIGHT: Comparison table ── */}
          <div className="flex flex-1 flex-col">
            <motion.p {...fadeUp(0.06)} className="arabic mb-2 text-[0.5rem] font-bold tracking-widest text-safarii-mint/40 uppercase">
              مقارنة الميزات
            </motion.p>

            <motion.div {...fadeUp(0.12)}
              className="flex-1 overflow-hidden rounded-2xl"
              style={{ border:'1px solid rgba(255,255,255,0.07)' }}>

              {/* Table header */}
              <div className="grid border-b border-white/[0.06]"
                   style={{ gridTemplateColumns:'1fr repeat(4, minmax(0,1fr))' }}>
                <div className="px-3 py-2 text-[0.46rem] font-bold tracking-wider text-safarii-smoke/35 uppercase">الميزة</div>
                {competitors.map(c => (
                  <div key={c} className="border-r border-white/[0.05] px-2 py-2 text-center">
                    <p className="arabic text-[0.5rem] font-semibold text-safarii-smoke/55">{c}</p>
                  </div>
                ))}
                {/* SAFARII column */}
                <div className="px-2 py-2 text-center"
                     style={{ background:'rgba(120,245,189,0.06)', borderRight:'1px solid rgba(120,245,189,0.15)' }}>
                  <p className="font-mono text-[0.46rem] font-black text-safarii-mint/80">SAFARII</p>
                </div>
              </div>

              {/* Rows */}
              {features.map((feat, fi) => (
                <motion.div
                  key={feat}
                  {...fadeUp(0.18 + fi * 0.05)}
                  className="grid border-b border-white/[0.04] last:border-0"
                  style={{ gridTemplateColumns:'1fr repeat(4, minmax(0,1fr))' }}
                >
                  {/* Feature name */}
                  <div className="flex items-center px-3 py-2"
                       style={{ background: fi % 2 === 0 ? 'rgba(255,255,255,0.012)' : 'transparent' }}>
                    <span className="arabic text-[0.58rem] font-medium text-safarii-ivory/75">{feat}</span>
                  </div>
                  {/* Competitor checks */}
                  {matrix[fi].map((has, ci) => (
                    <div key={ci} className="flex items-center justify-center border-r border-white/[0.04] py-2"
                         style={{ background: fi % 2 === 0 ? 'rgba(255,255,255,0.012)' : 'transparent' }}>
                      {has
                        ? <Check size={11} className="text-safarii-mint/55" strokeWidth={2.5} />
                        : <X size={10} className="text-red-400/40" strokeWidth={2} />}
                    </div>
                  ))}
                  {/* SAFARII — always check */}
                  <div className="flex items-center justify-center py-2"
                       style={{ background:'rgba(120,245,189,0.04)' }}>
                    <Check size={12} style={{ color:'#4ade80' }} strokeWidth={2.5} />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* SAFARII positioning badge */}
            <motion.div {...fadeUp(0.55)}
              className="mt-2 flex items-center gap-2 rounded-xl px-3.5 py-2"
              style={{ background:'rgba(74,222,128,0.08)', border:'1px solid rgba(74,222,128,0.20)' }}>
              <span className="h-2 w-2 rounded-full bg-safarii-mint/70 shrink-0" />
              <p className="arabic text-[0.58rem] font-semibold text-safarii-mint/80">
                SAFARII = Smart Transport SaaS Ecosystem — وليس مجرد Booking App
              </p>
            </motion.div>
          </div>

        </div>

        {/* ── FOOTER ── */}
        <motion.div {...fadeUp(0.65)}
          className="mt-3 flex items-center justify-center gap-3 rounded-2xl border border-safarii-mint/10 px-5 py-2"
          style={{ background:'rgba(15,61,46,0.28)', backdropFilter:'blur(8px)' }}>
          <span className="h-1.5 w-1.5 rounded-full bg-safarii-mint/60 shrink-0" />
          <p className="arabic text-center text-[0.58rem] text-safarii-ivory/60">{page.positioning}</p>
          <span className="h-1.5 w-1.5 rounded-full bg-safarii-mint/60 shrink-0" />
        </motion.div>

      </div>
    </div>
  )
}

export default Competition
