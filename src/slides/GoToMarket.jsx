import { motion } from 'framer-motion'
import { GraduationCap, Gift, MapPin, Share2, Users2 } from 'lucide-react'
import { getPageContent } from '../data/content'

const page = getPageContent('go-to-market')

const ICONS = { Share2, GraduationCap, MapPin, Users2, Gift }

const PHASE_COLORS = {
  mint:   { accent:'#4ade80', bg:'rgba(74,222,128,0.07)',  border:'rgba(74,222,128,0.20)'  },
  blue:   { accent:'#60a5fa', bg:'rgba(96,165,250,0.07)',  border:'rgba(96,165,250,0.20)'  },
  cyan:   { accent:'#22d3ee', bg:'rgba(34,211,238,0.07)',  border:'rgba(34,211,238,0.20)'  },
  gold:   { accent:'#fbbf24', bg:'rgba(251,191,36,0.07)',  border:'rgba(251,191,36,0.20)'  },
  purple: { accent:'#a78bfa', bg:'rgba(167,139,250,0.07)', border:'rgba(167,139,250,0.20)' },
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0,  filter: 'blur(0px)' },
  transition: { duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] },
})

/* ════════════════════════════════════════════════════════
   GO-TO-MARKET SLIDE
════════════════════════════════════════════════════════ */
function GoToMarket() {
  return (
    <div className="deck-slide overflow-hidden" dir="rtl">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0" style={{
        background:
          'radial-gradient(ellipse 60% 50% at 50% 15%, rgba(74,222,128,0.05) 0%, transparent 100%),' +
          'radial-gradient(ellipse 45% 45% at 90% 80%, rgba(251,191,36,0.04) 0%, transparent 100%)',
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

          {/* ── LEFT: 4-phase roadmap ── */}
          <div className="flex w-[52%] shrink-0 flex-col">
            <motion.p {...fadeUp(0.06)} className="arabic mb-2 text-[0.5rem] font-bold tracking-widest text-safarii-mint/40 uppercase">
              مراحل دخول السوق
            </motion.p>
            <div className="flex flex-1 flex-col gap-2">
              {page.phases.map((ph, i) => {
                const c = PHASE_COLORS[ph.color] ?? PHASE_COLORS.mint
                return (
                  <motion.div key={ph.num} {...fadeUp(0.10 + i * 0.09)}
                    className="relative flex flex-1 items-center gap-3 overflow-hidden rounded-2xl px-4 py-0"
                    style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                    {/* Phase number */}
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                         style={{ background:`${c.accent}18`, border:`1px solid ${c.accent}35` }}>
                      <span className="font-mono text-[0.52rem] font-black" style={{ color: c.accent }}>{ph.num}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="arabic text-[0.72rem] font-bold text-safarii-ivory/92">{ph.title}</p>
                      <p className="arabic text-[0.56rem] text-safarii-smoke/62">{ph.detail}</p>
                    </div>
                    {/* Connector arrow except last */}
                    {i < page.phases.length - 1 && (
                      <div className="absolute -bottom-[9px] right-[28px] z-10">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M5 0v8M1 5l4 4 4-4" stroke={c.accent + '60'} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* ── RIGHT: Channels + Network Effect ── */}
          <div className="flex flex-1 flex-col gap-3">

            {/* Channels */}
            <div className="flex flex-col gap-2">
              <motion.p {...fadeUp(0.06)} className="arabic text-[0.5rem] font-bold tracking-widest text-safarii-mint/40 uppercase">
                قنوات التسويق
              </motion.p>
              <div className="flex flex-wrap gap-2">
                {page.channels.map((ch, i) => {
                  const c = PHASE_COLORS[ch.color] ?? PHASE_COLORS.mint
                  const Icon = ICONS[ch.icon] ?? Share2
                  return (
                    <motion.div key={ch.name} {...fadeUp(0.14 + i * 0.07)}
                      className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5"
                      style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                      <Icon size={10} style={{ color: c.accent, flexShrink:0 }} />
                      <span className="arabic text-[0.58rem] font-semibold" style={{ color: c.accent }}>{ch.name}</span>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Network Effect card */}
            <motion.div {...fadeUp(0.44)}
              className="relative flex flex-1 flex-col justify-center overflow-hidden rounded-2xl px-5 py-4"
              style={{ background:'rgba(120,245,189,0.05)', border:'1px solid rgba(120,245,189,0.18)' }}>

              {/* Soft bloom */}
              <div className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 rounded-full"
                   style={{ background:'rgba(74,222,128,0.10)', filter:'blur(18px)' }} />

              <div className="relative">
                <div className="mb-2 flex items-center gap-2">
                  {/* Animated orbit rings */}
                  <div className="relative h-9 w-9 shrink-0">
                    <motion.div className="absolute inset-0 rounded-full border border-safarii-mint/20"
                      animate={{ scale:[1,1.25,1], opacity:[0.6,0,0.6] }}
                      transition={{ duration:3, repeat:Infinity, ease:'easeOut' }} />
                    <motion.div className="absolute inset-0 rounded-full border border-safarii-mint/15"
                      animate={{ scale:[1,1.55,1], opacity:[0.4,0,0.4] }}
                      transition={{ duration:3, repeat:Infinity, ease:'easeOut', delay:0.8 }} />
                    <div className="absolute inset-[6px] rounded-full bg-safarii-mint/15 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-safarii-mint/80" />
                    </div>
                  </div>
                  <p className="font-mono text-[0.7rem] font-black text-safarii-mint/85">Network Effect</p>
                </div>
                <p className="arabic text-[0.6rem] leading-relaxed text-safarii-smoke/70">
                  {page.networkEffect.desc}
                </p>
                {/* Visual flow */}
                <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                  {['شركات النقل', '→', 'السائقون', '→', 'المسافرون', '→', 'بيانات', '→', 'تحسين'].map((item, i) => (
                    <span key={i} className={
                      item === '→'
                        ? 'text-safarii-mint/30 text-[0.5rem]'
                        : 'arabic rounded-lg px-1.5 py-0.5 text-[0.48rem] font-semibold text-safarii-mint/70'
                    } style={item !== '→' ? { background:'rgba(120,245,189,0.10)', border:'1px solid rgba(120,245,189,0.18)' } : {}}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>

        </div>

        {/* ── FOOTER ── */}
        <motion.div {...fadeUp(0.65)}
          className="mt-3 flex items-center justify-center gap-3 rounded-2xl border border-safarii-mint/10 px-5 py-2"
          style={{ background:'rgba(15,61,46,0.28)', backdropFilter:'blur(8px)' }}>
          <span className="h-1.5 w-1.5 rounded-full bg-safarii-mint/60 shrink-0" />
          <p className="arabic text-center text-[0.58rem] text-safarii-ivory/60">{page.message}</p>
          <span className="h-1.5 w-1.5 rounded-full bg-safarii-mint/60 shrink-0" />
        </motion.div>

      </div>
    </div>
  )
}

export default GoToMarket
