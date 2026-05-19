import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'
import { content } from '../data/content'

function TopNav({ currentIndex, navVisible, progress, section, slideCount, title }) {
  return (
    <motion.header
      animate={{
        opacity: navVisible ? 1 : 0,
        y: navVisible ? 0 : -18,
      }}
      className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-20 items-center border-b border-white/10 bg-[linear-gradient(180deg,rgba(2,6,4,0.92),rgba(2,6,4,0.54))] px-5 backdrop-blur-2xl lg:px-10 xl:px-16"
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      <div className="flex w-full items-center justify-between gap-6">
        <div className="flex items-center gap-3 text-left" dir="ltr">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-safarii-mint/30 bg-safarii-mint/10 text-safarii-mint shadow-[0_0_28px_rgba(120,245,189,0.12)] xl:h-11 xl:w-11">
            <Compass size={20} strokeWidth={1.8} />
          </div>
          <div>
            <p className="text-sm font-semibold leading-none text-safarii-ivory">{content.ui.topNav.brandName}</p>
            <p className="mt-1 text-xs tracking-[0.18em] text-safarii-smoke">{content.ui.topNav.tagline}</p>
          </div>
        </div>

        <div className="min-w-0 flex-1 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-safarii-mint/85">{section}</p>
          <p className="mt-1 truncate text-base font-semibold text-safarii-ivory lg:text-[1.1rem] xl:text-[1.2rem]">{title}</p>
          <div className="mx-auto mt-3 h-1.5 max-w-sm overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-l from-safarii-mint to-safarii-gold transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="text-right" dir="ltr">
          <p className="font-mono text-sm text-safarii-mint">
            {String(currentIndex + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
          </p>
          <p className="mt-1 text-xs text-safarii-smoke">
            {progress}
            {content.ui.topNav.progressSuffix}
          </p>
          <p className="rtl-mix mt-1 text-xs text-safarii-smoke" dir="rtl">{content.ui.topNav.shortcutsHint}</p>
        </div>
      </div>
    </motion.header>
  )
}

export default TopNav
