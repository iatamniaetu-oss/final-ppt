import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { MapPin, GraduationCap, CalendarDays, Smartphone, Car, LayoutDashboard, Cpu } from 'lucide-react'
import logo from '../assets/logo/LOGO.png'
import { getPageContent } from '../data/content'
import { useThemeMode } from '../themeMode'

const page = getPageContent('cover')

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0,  filter: 'blur(0px)' },
  transition: { duration: 0.62, delay, ease: [0.16, 1, 0.3, 1] },
})

/* ══════════════════════════════════════════════════════════
   PREMIUM BACKGROUND DECOR
   — Soft radial depth bloom
   — Elegant horizontal speed lines (left → fade right)
   — Fine dot grid accent
   — 100% renderable, VisionOS premium aesthetic
══════════════════════════════════════════════════════════ */
function BackgroundDecor() {
  // Horizontal lines configuration
  const lines = useMemo(() => [
    // y%, opacity, dash, width, delay, drift
    { y: 8,   op: 0.18, dash: '16 28', w: 1.2, d: 0.0, drift: 5  },
    { y: 16,  op: 0.10, dash: '8 40',  w: 0.8, d: 0.3, drift: -4 },
    { y: 26,  op: 0.22, dash: '20 22', w: 1.4, d: 0.6, drift: 6  },
    { y: 34,  op: 0.12, dash: '6 36',  w: 0.7, d: 0.9, drift: -3 },
    { y: 43,  op: 0.30, dash: '24 18', w: 1.8, d: 0.1, drift: 7  }, // ← brightest: center
    { y: 50,  op: 0.14, dash: '10 30', w: 0.9, d: 0.4, drift: -5 },
    { y: 58,  op: 0.20, dash: '18 24', w: 1.3, d: 0.7, drift: 6  },
    { y: 66,  op: 0.10, dash: '7 42',  w: 0.7, d: 1.0, drift: -3 },
    { y: 74,  op: 0.18, dash: '14 28', w: 1.1, d: 0.2, drift: 5  },
    { y: 82,  op: 0.08, dash: '5 44',  w: 0.6, d: 0.8, drift: -4 },
    { y: 90,  op: 0.12, dash: '10 32', w: 0.8, d: 0.5, drift: 4  },
  ], [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* ── Deep radial bloom (left-center) ── */}
      <div className="absolute inset-0" style={{
        background:
          'radial-gradient(ellipse 55% 65% at 22% 48%, rgba(15,61,46,0.60) 0%, transparent 100%),' +
          'radial-gradient(ellipse 35% 40% at 6%  18%, rgba(31,122,85,0.12) 0%, transparent 100%),' +
          'radial-gradient(ellipse 30% 35% at 18% 82%, rgba(15,61,46,0.18) 0%, transparent 100%)',
      }} />

      {/* ── Animated emerald bloom (breathing) ── */}
      <motion.div className="absolute" style={{
        left: '8%', top: '28%',
        width: '42%', height: '44%',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(78,209,141,0.07) 0%, transparent 70%)',
        filter: 'blur(28px)',
      }}
        animate={{ scale: [1, 1.10, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ── SVG: speed lines + dot grid ── */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1600 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Right-side fade — lines disappear before the title */}
          <linearGradient id="line-fade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"  stopColor="white" stopOpacity="0.9"/>
            <stop offset="45%" stopColor="white" stopOpacity="0.8"/>
            <stop offset="62%" stopColor="white" stopOpacity="0.3"/>
            <stop offset="74%" stopColor="white" stopOpacity="0"/>
          </linearGradient>
          <mask id="fade-mask">
            <rect width="1600" height="900" fill="url(#line-fade)"/>
          </mask>

          {/* Soft glow for the center line */}
          <filter id="line-glow" x="-5%" y="-400%" width="110%" height="900%">
            <feGaussianBlur stdDeviation="3" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <g mask="url(#fade-mask)">

          {/* ── HORIZONTAL SPEED LINES ── */}
          {lines.map((l, i) => {
            const y = (l.y / 100) * 900
            const isBright = l.op >= 0.28
            return (
              <motion.line
                key={`line-${i}`}
                x1={-20} y1={y} x2={1200} y2={y}
                stroke="rgba(120,245,189,1)"
                strokeWidth={l.w}
                strokeDasharray={l.dash}
                strokeLinecap="round"
                filter={isBright ? 'url(#line-glow)' : undefined}
                opacity={l.op}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: 1,
                  opacity: l.op,
                  y: [0, l.drift, 0, -l.drift, 0],
                }}
                transition={{
                  pathLength: { duration: 2.0 + i * 0.15, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.1 },
                  opacity:     { duration: 0.8, delay: 0.1 + i * 0.1 },
                  y:           { duration: 6 + i * 0.8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 },
                }}
              />
            )
          })}

          {/* ── FINE DOT GRID (left portion, very subtle) ── */}
          {Array.from({ length: 18 }, (_, col) =>
            Array.from({ length: 12 }, (_, row) => {
              const x = 40 + col * 62
              const y = 55 + row * 74
              if (x > 1160) return null
              const dist = Math.sqrt((x - 340) ** 2 + (y - 448) ** 2)
              const op = Math.max(0.04, 0.22 - dist / 1100)
              return (
                <motion.circle
                  key={`dot-${col}-${row}`}
                  cx={x} cy={y} r={1.2}
                  fill="rgba(120,245,189,1)"
                  opacity={op}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [op * 0.5, op, op * 0.5] }}
                  transition={{
                    duration: 4 + ((col * 3 + row) % 5),
                    delay: 1.5 + (col * 0.08 + row * 0.06),
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              )
            })
          )}

          {/* ── ACCENT: two bright diagonal speed rays ── */}
          <motion.line
            x1={-20} y1={385} x2={1100} y2={370}
            stroke="rgba(120,245,189,1)"
            strokeWidth={2.0}
            strokeLinecap="round"
            filter="url(#line-glow)"
            opacity={0}
            animate={{ opacity: [0, 0.22, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />
          <motion.line
            x1={-20} y1={452} x2={1050} y2={440}
            stroke="rgba(78,209,141,1)"
            strokeWidth={1.4}
            strokeLinecap="round"
            filter="url(#line-glow)"
            opacity={0}
            animate={{ opacity: [0, 0.16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 3.5 }}
          />

        </g>
      </svg>

      {/* ── Right-side vignette — title area stays clean ── */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, transparent 0%, transparent 38%, rgba(4,17,12,0.50) 54%, rgba(4,17,12,0.90) 68%, rgba(4,17,12,0.98) 80%)',
      }} />

    </div>
  )
}

function GradientText({ children }) {
  return (
    <span style={{
      background: 'linear-gradient(135deg,#a7f3d0 0%,#4ade80 45%,#34d399 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    }}>
      {children}
    </span>
  )
}

/* ── Ecosystem Strip ─────────────────────────────────── */
const ECOSYSTEM = [
  { Icon: Smartphone,      label: 'User App',       color: 'rgba(120,245,189,0.22)', border: 'rgba(120,245,189,0.35)', text: '#78f5bd' },
  { Icon: Car,             label: 'Driver App',      color: 'rgba(96,165,250,0.15)',  border: 'rgba(96,165,250,0.30)',  text: '#60a5fa' },
  { Icon: LayoutDashboard, label: 'Company App',     color: 'rgba(216,179,92,0.15)',  border: 'rgba(216,179,92,0.30)',  text: '#d8b35c' },
  { Icon: Cpu,             label: 'Super Admin App', color: 'rgba(167,139,250,0.15)', border: 'rgba(167,139,250,0.30)', text: '#a78bfa' },
]

const DAY_ECOSYSTEM = [
  { Icon: Smartphone,      label: 'User App',       color: 'rgba(15,118,110,0.10)', border: 'rgba(15,118,110,0.20)', text: '#0f766e' },
  { Icon: Car,             label: 'Driver App',      color: 'rgba(51,65,85,0.08)',   border: 'rgba(51,65,85,0.18)',   text: '#475569' },
  { Icon: LayoutDashboard, label: 'Company App',     color: 'rgba(161,98,7,0.08)',   border: 'rgba(161,98,7,0.18)',   text: '#a16207' },
  { Icon: Cpu,             label: 'Super Admin App', color: 'rgba(100,116,139,0.08)', border: 'rgba(100,116,139,0.18)', text: '#64748b' },
]

function EcosystemStrip({ isDayMode }) {
  const ecosystem = isDayMode ? DAY_ECOSYSTEM : ECOSYSTEM

  return (
    <div className="flex items-center justify-end gap-2" dir="ltr">
      {ecosystem.map(({ Icon, label, color, border, text }, i) => (
        <motion.div
          key={label}
          {...fadeUp(0.72 + i * 0.08)}
          className="flex items-center gap-1.5 rounded-xl px-3 py-1.5"
          style={{ background: color, border: `1px solid ${border}`, backdropFilter: 'blur(8px)' }}
        >
          <Icon size={11} style={{ color: text, flexShrink: 0 }} />
          <span className="text-[0.58rem] font-semibold tracking-wide whitespace-nowrap" style={{ color: text }}>
            {label}
          </span>
          {i < ECOSYSTEM.length - 1 && (
            <span className={`ml-2 text-[0.5rem] ${isDayMode ? 'text-slate-400' : 'text-white/20'}`}>→</span>
          )}
        </motion.div>
      ))}
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   COVER SLIDE
════════════════════════════════════════════════════════ */
function Cover() {
  const themeMode = useThemeMode()
  const isDayMode = themeMode === 'day'

  return (
    <div className="deck-slide cover-slide overflow-hidden" dir="rtl">

      <BackgroundDecor />

      <div className="relative z-10 flex h-full flex-col">

        {/* ── TOP BAR ── */}
        <motion.header {...fadeUp(0)}
          className={`flex items-center justify-between border-b px-10 py-3.5 xl:px-14 xl:py-4 ${isDayMode ? 'border-slate-300/70 bg-white/72' : 'border-white/[0.07] bg-white/[0.018]'}`}
        >
          <div className="flex items-center gap-3">
            <div className="overflow-hidden rounded-xl shadow-[0_6px_24px_rgba(0,0,0,0.4)]"
                 style={{ background:'#78f5bd', isolation:'isolate', width:'2.4rem', height:'2.4rem' }}>
              <img alt="Safarii" src={logo} style={{
                mixBlendMode:'multiply', display:'block',
                width:'100%', height:'100%', objectFit:'contain', padding:'4px',
              }} />
            </div>
            <div className="leading-none">
              <p className={`text-[0.7rem] font-bold tracking-[0.14em] uppercase ${isDayMode ? 'text-slate-900' : 'text-safarii-ivory/95'}`}>Safarii</p>
              <p className={`mt-0.5 text-[0.44rem] tracking-[0.2em] uppercase ${isDayMode ? 'text-slate-500/80' : 'text-safarii-smoke/50'}`}>سفري · Smart Transport</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <GraduationCap size={11} className={`shrink-0 ${isDayMode ? 'text-emerald-700/60' : 'text-safarii-mint/50'}`} />
              <p className={`arabic text-[0.6rem] ${isDayMode ? 'text-slate-600' : 'text-safarii-smoke/60'}`}>{page.specialty}</p>
            </div>
            <div className={`h-3 w-px ${isDayMode ? 'bg-slate-300' : 'bg-white/[0.1]'}`} />
            <div className="flex items-center gap-1.5">
              <MapPin size={11} className={`shrink-0 ${isDayMode ? 'text-slate-500' : 'text-safarii-smoke/40'}`} />
              <p className={`arabic text-[0.6rem] ${isDayMode ? 'text-slate-600' : 'text-safarii-smoke/55'}`}>{page.university}</p>
            </div>
          </div>
        </motion.header>

        {/* ── HERO ── */}
        <div className="flex flex-1 flex-col justify-center px-12 xl:px-20" dir="rtl">

          <motion.div {...fadeUp(0.12)} className="mb-4 xl:mb-5">
            <span className="eyebrow-chip">{page.eyebrow}</span>
          </motion.div>

          <motion.p {...fadeUp(0.22)}
            className="mb-3 text-right font-mono text-[0.62rem] font-medium tracking-[0.26em] uppercase xl:text-[0.66rem]"
            style={{ color: isDayMode ? 'rgba(15,118,110,0.55)' : 'rgba(120,245,189,0.52)' }}
          >
            {page.impactTagline}
          </motion.p>

          <motion.h1 {...fadeUp(0.32)}
            className="arabic font-black leading-[1.06] text-right"
            style={{ fontSize:'clamp(2.7rem,5vw,5.65rem)' }}
          >
            <GradientText>{page.heroLine1}</GradientText>
          </motion.h1>

          <motion.p {...fadeUp(0.42)}
            className={`arabic text-right font-bold ${isDayMode ? 'text-slate-900' : 'text-safarii-ivory/90'}`}
            style={{ fontSize:'clamp(1.2rem,2vw,2.12rem)', lineHeight:1.3, marginTop:'0.32em' }}
          >
            {page.heroLine2}
          </motion.p>

          <motion.div
            animate={{ scaleX:1, opacity:1 }} initial={{ scaleX:0, opacity:0 }}
            className="my-5 origin-right xl:my-6"
            style={{
              height: 1.5,
              width: 'min(32rem,55%)',
              background: isDayMode
                ? 'linear-gradient(to left,#0f766e,rgba(15,118,110,0.22) 60%,transparent)'
                : 'linear-gradient(to left,#78f5bd,rgba(120,245,189,0.25) 60%,transparent)',
            }}
            transition={{ duration:0.8, delay:0.55, ease:[0.16,1,0.3,1] }}
          />

          <motion.p {...fadeUp(0.56)}
            className={`arabic max-w-xl text-right ${isDayMode ? 'text-slate-600' : 'text-safarii-smoke'}`}
            style={{ fontSize:'clamp(1rem,1.35vw,1.3rem)', lineHeight:1.75 }}
          >
            {page.heroSubtitle}
          </motion.p>

          <motion.div {...fadeUp(0.68)} className="mt-6 xl:mt-7">
            <EcosystemStrip isDayMode={isDayMode} />
          </motion.div>
        </div>

        {/* ── FOOTER ─ single compact line ── */}
        <motion.footer {...fadeUp(0.82)}
          className={`px-10 py-0.5 xl:px-14 ${isDayMode ? 'border-t border-slate-300/60' : 'border-t border-white/[0.06]'}`}
          style={{ background: isDayMode ? 'rgba(255,255,255,0.8)' : 'rgba(4,17,12,0.88)', backdropFilter: 'blur(12px)' }}
          dir="rtl"
        >
          <div className="cover-footer-row flex items-center h-12 xl:h-14">

            <div className="flex min-w-0 flex-[1.3] items-center gap-2.5">
              <span className={`shrink-0 text-[0.55rem] font-bold tracking-widest uppercase ${isDayMode ? 'text-emerald-700/70' : 'text-safarii-mint/45'}`}>
                {page.teamLabel}
              </span>
              <span className={`h-3 w-px shrink-0 ${isDayMode ? 'bg-slate-300' : 'bg-white/10'}`} />
              <div className="flex min-w-0 flex-wrap items-center gap-y-1">
                {page.teamMembers.map((m, i) => (
                  <motion.span key={m} {...fadeUp(0.88 + i * 0.06)}
                    className={`arabic text-[0.82rem] font-bold xl:text-[0.88rem] ${isDayMode ? 'text-slate-800' : 'text-safarii-ivory/88'}`}>
                    {m}
                    {i < page.teamMembers.length - 1 && (
                      <span className={`mx-2 font-light ${isDayMode ? 'text-emerald-700/30' : 'text-safarii-mint/30'}`}>·</span>
                    )}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className={`mx-5 h-5 w-px shrink-0 ${isDayMode ? 'bg-slate-300' : 'bg-white/[0.08]'}`} />

            <div className="flex min-w-0 flex-[1.1] items-center gap-2.5 shrink-0">
              <span className={`shrink-0 text-[0.55rem] font-bold tracking-widest uppercase ${isDayMode ? 'text-amber-700/65' : 'text-safarii-gold/45'}`}>
                {page.supervisorsLabel}
              </span>
              <span className={`h-3 w-px shrink-0 ${isDayMode ? 'bg-slate-300' : 'bg-white/10'}`} />
              <div className="flex min-w-0 items-center flex-wrap gap-y-1">
                {page.supervisors.map((s, i) => (
                  <motion.span key={s} {...fadeUp(1.18 + i * 0.06)}
                    className={`arabic text-[0.82rem] font-bold xl:text-[0.88rem] ${isDayMode ? 'text-slate-800' : 'text-safarii-ivory/85'}`}>
                    {s}
                    {i < page.supervisors.length - 1 && (
                      <span className={`mx-2 font-light ${isDayMode ? 'text-amber-700/30' : 'text-safarii-gold/30'}`}>·</span>
                    )}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className={`mx-5 h-5 w-px shrink-0 ${isDayMode ? 'bg-slate-300' : 'bg-white/[0.08]'}`} />

            <motion.div {...fadeUp(1.36)} className="flex items-center gap-1.5 shrink-0">
              <CalendarDays size={12} className={isDayMode ? 'text-slate-500' : 'text-safarii-smoke/40'} />
              <span className={`arabic text-[0.68rem] ${isDayMode ? 'text-slate-600' : 'text-safarii-ivory/60'}`}>{page.defenseDate}</span>
            </motion.div>

          </div>
        </motion.footer>

      </div>
    </div>
  )
}

export default Cover
