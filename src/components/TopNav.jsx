import { motion } from 'framer-motion'
import logo from '../assets/logo/LOGO.png'
import { content } from '../data/content'

function TopNav({ currentIndex, navVisible, onToggleTheme, progress, section, slideCount, themeMode }) {
  const isDayMode = themeMode === 'day'

  return (
    <motion.header
      animate={{ opacity: navVisible ? 1 : 0, y: navVisible ? 0 : -20 }}
      className={[
        'pointer-events-none absolute inset-x-0 top-0 z-30 flex h-14 items-center border-b px-5 backdrop-blur-2xl lg:px-10 xl:px-14',
        isDayMode
          ? 'border-slate-300/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(244,241,235,0.86))]'
          : 'border-white/[0.07] bg-[linear-gradient(180deg,rgba(3,11,5,0.95),rgba(3,11,5,0.60))]',
      ].join(' ')}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      {/* Progress line at very bottom of nav */}
      <div className={`absolute inset-x-0 bottom-0 h-px overflow-hidden ${isDayMode ? 'bg-slate-300/70' : 'bg-white/[0.05]'}`}>
        <motion.div
          animate={{ width: `${progress}%` }}
          className={`h-full ${isDayMode ? 'bg-gradient-to-l from-emerald-500/80 via-emerald-500/45 to-transparent' : 'bg-gradient-to-l from-safarii-mint/80 via-safarii-mint/50 to-transparent'}`}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>

      <div className="flex w-full items-center justify-between gap-4" dir="ltr">
        {/* Left: Logo — mint container removes white bg via multiply blend */}
        <div className="flex items-center gap-3">
          <div
            className="overflow-hidden rounded-lg"
            style={{ background: isDayMode ? '#e2e8f0' : '#78f5bd', isolation: 'isolate', width: '32px', height: '32px', flexShrink: 0 }}
          >
            <img
              alt="Safarii logo"
              src={logo}
              style={{ mixBlendMode: 'multiply', display: 'block', width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
          <div dir="ltr">
            <p className={`text-[0.82rem] font-semibold leading-none ${isDayMode ? 'text-slate-900' : 'text-safarii-ivory'}`}>
              {content.ui.topNav.brandName}
            </p>
            <p className={`mt-0.5 text-[0.6rem] tracking-[0.18em] uppercase ${isDayMode ? 'text-slate-600/80' : 'text-safarii-smoke/70'}`}>
              {content.ui.topNav.tagline}
            </p>
          </div>
        </div>

        {/* Center: current section pill */}
        <div className={`flex items-center gap-2 rounded-full border px-3 py-1 ${isDayMode ? 'border-slate-300 bg-white/70' : 'border-white/[0.08] bg-white/[0.04]'}`}>
          <div className={`h-1.5 w-1.5 rounded-full ${isDayMode ? 'bg-teal-600' : 'bg-safarii-mint'}`} />
          <p className={`text-[0.7rem] font-medium tracking-[0.1em] ${isDayMode ? 'text-slate-700' : 'text-safarii-smoke'}`} dir="rtl">
            {section}
          </p>
        </div>

        {/* Right: actions + counter */}
        <div className="flex items-center gap-3" dir="ltr">
          <button
            aria-label={isDayMode ? 'تبديل إلى الوضع الليلي' : 'تبديل إلى الوضع النهاري'}
            className={[
              'pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border text-[0.78rem] font-black transition',
              isDayMode
                ? 'border-slate-300 bg-white/90 text-slate-800 shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:bg-white'
                : 'border-white/10 bg-white/[0.05] text-safarii-mint hover:bg-white/[0.08]',
            ].join(' ')}
            onClick={onToggleTheme}
            type="button"
            title={isDayMode ? 'الوضع الليلي' : 'الوضع النهاري'}
          >
            U
          </button>

          <div className="text-right" dir="ltr">
            <p className={`font-mono text-[0.8rem] font-medium ${isDayMode ? 'text-slate-800' : 'text-safarii-mint'}`}>
              {String(currentIndex + 1).padStart(2, '0')}
              <span className={isDayMode ? 'text-slate-500/70' : 'text-safarii-smoke/50'}> / </span>
              {String(slideCount).padStart(2, '0')}
            </p>
            <p className={`mt-0.5 text-[0.6rem] ${isDayMode ? 'text-slate-600/80' : 'text-safarii-smoke/60'}`}>
              {content.ui.topNav.shortcutsHint}
            </p>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default TopNav
