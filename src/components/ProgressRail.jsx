import { motion } from 'framer-motion'
import { content } from '../data/content'

function ProgressRail({ activeIndex, navVisible, onSelect, slides, themeMode }) {
  const isDayMode = themeMode === 'day'
  const gotoTemplate = content.ui.progressRail.gotoAriaLabelTemplate
  const formatGoto = (title) => gotoTemplate.replace('{title}', title)

  return (
    <motion.aside
      animate={{ opacity: navVisible ? 1 : 0, x: navVisible ? 0 : 20 }}
      className="pointer-events-none absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex xl:right-7"
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      {/* Top fade line */}
      <div className={`h-10 w-px bg-gradient-to-b ${isDayMode ? 'from-transparent to-slate-400/30' : 'from-transparent to-white/15'}`} />

      {slides.map((slide, index) => {
        const isActive = index === activeIndex

        return (
          <div className="relative" key={slide.id}>
            <button
              aria-label={formatGoto(slide.title)}
              className="pointer-events-auto group relative flex items-center justify-center transition-all duration-250"
              onClick={() => onSelect(index)}
              type="button"
            >
              <motion.div
                animate={{
                  width: isActive ? 24 : 8,
                  backgroundColor: isActive ? (isDayMode ? '#0f766e' : '#78f5bd') : (isDayMode ? 'rgba(30,41,59,0.22)' : 'rgba(255,255,255,0.22)'),
                  boxShadow: isActive ? (isDayMode ? '0 0 12px rgba(15,118,110,0.2)' : '0 0 12px rgba(120,245,189,0.5)') : '0 0 0px transparent',
                }}
                className="h-2 rounded-full"
                transition={{ duration: 0.22, ease: 'easeOut' }}
              />
              {/* Hover tooltip */}
              <span className={`pointer-events-none absolute right-8 min-w-max rounded-xl border px-3 py-2 text-right text-[0.72rem] font-medium opacity-0 backdrop-blur-xl transition-opacity duration-150 group-hover:opacity-100 ${isDayMode ? 'border-slate-200 bg-white/95 text-slate-700 shadow-[0_14px_34px_rgba(15,23,42,0.12)]' : 'border-white/10 bg-safarii-pine/95 text-safarii-ivory shadow-keynote'}`}>
                {slide.title}
              </span>
            </button>
          </div>
        )
      })}

      {/* Bottom fade line */}
      <div className={`h-10 w-px bg-gradient-to-b ${isDayMode ? 'from-slate-400/30 to-transparent' : 'from-white/15 to-transparent'}`} />
    </motion.aside>
  )
}

export default ProgressRail
