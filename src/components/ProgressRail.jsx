import { motion } from 'framer-motion'
import { content } from '../data/content'

function ProgressRail({ activeIndex, navVisible, onSelect, slides }) {
  const gotoTemplate = content.ui.progressRail.gotoAriaLabelTemplate
  const formatGoto = (title) => gotoTemplate.replace('{title}', title)

  return (
    <motion.aside
      animate={{
        opacity: navVisible ? 1 : 0,
        x: navVisible ? 0 : 18,
      }}
      className="pointer-events-none absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2.5 xl:right-6 lg:flex"
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      <div className="h-12 w-px bg-gradient-to-b from-transparent via-white/20 to-white/10 xl:h-20" />
      {slides.map((slide, index) => {
        const isActive = index === activeIndex

        return (
          <button
            aria-label={formatGoto(slide.title)}
            className={[
              'pointer-events-auto group relative flex h-9 w-9 items-center justify-center rounded-full border transition duration-200',
              isActive
                ? 'border-safarii-mint bg-safarii-mint text-safarii-void shadow-[0_0_28px_rgba(120,245,189,0.35)]'
                : 'border-white/15 bg-white/[0.04] text-white/45 hover:border-safarii-mint/60 hover:text-safarii-mint',
            ].join(' ')}
            key={slide.id}
            onClick={() => onSelect(index)}
            type="button"
          >
            <span className="text-[0.72rem] font-semibold" dir="ltr">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="pointer-events-none absolute right-12 min-w-max rounded-xl border border-white/10 bg-safarii-night/90 px-3 py-2 text-right text-xs font-medium text-safarii-ivory opacity-0 shadow-emerald backdrop-blur transition group-hover:opacity-100">
              {slide.title}
            </span>
          </button>
        )
      })}
      <div className="h-12 w-px bg-gradient-to-b from-white/10 via-white/20 to-transparent xl:h-20" />
    </motion.aside>
  )
}

export default ProgressRail
