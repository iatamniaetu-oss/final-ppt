import { motion } from 'framer-motion'

/**
 * DotRail — a minimal dot-strip pinned at screen bottom-center.
 * Always visible regardless of nav visibility.
 * Click a dot to jump to that slide.
 */
function DotRail({ activeIndex, slides, onSelect, themeMode }) {
  const isDayMode = themeMode === 'day'

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center">
      <div className={`pointer-events-auto flex items-center gap-[7px] rounded-full border px-4 py-2 backdrop-blur-xl ${isDayMode ? 'border-slate-300 bg-white/80 shadow-[0_16px_40px_rgba(15,23,42,0.10)]' : 'border-white/[0.08] bg-black/30'}`}>
        {slides.map((slide, i) => {
          const isActive = i === activeIndex
          return (
            <button
              key={slide.id}
              aria-label={slide.title}
              className="relative flex items-center justify-center transition-all duration-200"
              style={{ width: isActive ? 20 : 8, height: 8 }}
              title={slide.title}
              onClick={() => onSelect(i)}
            >
              <motion.span
                animate={{
                  width: isActive ? 20 : 8,
                  backgroundColor: isActive ? (isDayMode ? '#0f766e' : '#78f5bd') : (isDayMode ? 'rgba(51,65,85,0.22)' : 'rgba(255,255,255,0.28)'),
                  opacity: isActive ? 1 : 0.5,
                }}
                className="absolute inset-0 rounded-full"
                transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default DotRail
