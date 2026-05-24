import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'
import TopNav from './components/TopNav'
import ProgressRail from './components/ProgressRail'
import PresenterMode from './components/PresenterMode'
import { slides } from './data/slides'
import { ThemeModeContext } from './themeMode'
import './App.css'

/* ── Cinematic clip-path curtain transition ───────────────────────
   Direction +1  (forward):  new slide rises from below via clip-path
   Direction -1  (backward): new slide descends from above
   Combines clip-path reveal with subtle scale + opacity for depth
──────────────────────────────────────────────────────────────────── */
const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    scale: 0.97,
    clipPath:
      direction > 0
        ? 'inset(4% 0% 4% 0% round 16px)'
        : 'inset(4% 0% 4% 0% round 16px)',
    filter: 'blur(6px) brightness(0.7)',
    y: direction > 0 ? 24 : -24,
  }),
  center: {
    opacity: 1,
    scale: 1,
    clipPath: 'inset(0% 0% 0% 0% round 0px)',
    filter: 'blur(0px) brightness(1)',
    y: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    scale: 1.015,
    clipPath:
      direction > 0
        ? 'inset(0% 0% 8% 0% round 12px)'
        : 'inset(8% 0% 0% 0% round 12px)',
    filter: 'blur(8px) brightness(1.15)',
    y: direction > 0 ? -18 : 18,
  }),
}

const transitionConfig = {
  duration: 0.52,
  ease: [0.16, 1, 0.3, 1], // custom spring-like cubic
}

/* ──────────────────────────────────────────────────────────────── */

function App() {
  const [[activeIndex, direction], setSlide] = useState([0, 0])
  const [navVisible, setNavVisible] = useState(true)
  const [presenterOpen, setPresenterOpen] = useState(false)
  const [themeMode, setThemeMode] = useState(() => {
    if (typeof window === 'undefined') return 'night'
    return window.localStorage.getItem('presentation-theme') ?? 'night'
  })
  const isDayMode = themeMode === 'day'

  const activeSlide = slides[activeIndex]
  const SlideComponent = activeSlide.component

  const goToSlide = useCallback((nextIndex) => {
    setSlide(([currentIndex]) => {
      const clamped = Math.min(Math.max(nextIndex, 0), slides.length - 1)
      if (clamped === currentIndex) return [currentIndex, 0]
      return [clamped, clamped > currentIndex ? 1 : -1]
    })
  }, [])

  const goNext = useCallback(() => {
    setSlide(([i]) => [Math.min(i + 1, slides.length - 1), 1])
  }, [])

  const goPrevious = useCallback(() => {
    setSlide(([i]) => [Math.max(i - 1, 0), -1])
  }, [])

  const resetPresentation = useCallback(() => {
    setSlide(([i]) => [0, i === 0 ? 0 : -1])
  }, [])

  const toggleNavigationUi = useCallback(() => {
    setNavVisible((v) => !v)
  }, [])

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.()
      return
    }
    await document.exitFullscreen?.()
  }, [])

  const togglePresenter = useCallback(() => {
    setPresenterOpen((v) => !v)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeMode((mode) => (mode === 'day' ? 'night' : 'day'))
  }, [])

  useEffect(() => {
    window.localStorage.setItem('presentation-theme', themeMode)
  }, [themeMode])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (presenterOpen && (e.key === 'Escape' || e.key === 'p' || e.key === 'P')) {
        setPresenterOpen(false)
        return
      }
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrevious()
      if (e.key === 'h' || e.key === 'H') toggleNavigationUi()
      if (e.key === 'r' || e.key === 'R') resetPresentation()
      if (e.key === 'f' || e.key === 'F') void toggleFullscreen()
      if (e.key === 'p' || e.key === 'P') togglePresenter()
      if (e.key === 'u' || e.key === 'U') toggleTheme()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrevious, presenterOpen, resetPresentation, toggleFullscreen, toggleNavigationUi, togglePresenter, toggleTheme])

  const progress = useMemo(
    () => Math.round(((activeIndex + 1) / slides.length) * 100),
    [activeIndex],
  )

  return (
    <ThemeModeContext.Provider value={themeMode}>
    <div className={`presentation-frame cinematic-shell ${isDayMode ? 'theme-day' : 'theme-night'} relative h-screen w-screen overflow-hidden`} dir="rtl">
      {/* Subtle grid overlay */}
      <div
        className={`pointer-events-none absolute inset-0 bg-[size:80px_80px] ${isDayMode ? 'bg-[linear-gradient(90deg,rgba(64,96,80,0.06)_1px,transparent_1px),linear-gradient(0deg,rgba(64,96,80,0.05)_1px,transparent_1px)] opacity-35' : 'bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.035)_1px,transparent_1px)] opacity-20'}`}
      />
      <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-48 ${isDayMode ? 'bg-gradient-to-t from-[#e8ece5]/80 to-transparent' : 'bg-gradient-to-t from-black/50 to-transparent'}`} />

      {/* Presenter mode overlay */}
      <PresenterMode
        active={presenterOpen}
        activeIndex={activeIndex}
        slides={slides}
        themeMode={themeMode}
        onClose={() => setPresenterOpen(false)}
      />

      <TopNav
        currentIndex={activeIndex}
        navVisible={navVisible}
        progress={progress}
        section={activeSlide.section}
        themeMode={themeMode}
        onToggleTheme={toggleTheme}
        slideCount={slides.length}
        title={activeSlide.title}
      />

      <main
        className={[
          'presentation-main relative z-10 flex h-full items-center',
          navVisible ? 'presentation-main--framed' : 'presentation-main--immersive',
          isDayMode ? 'presentation-main--day' : 'presentation-main--night',
        ].join(' ')}
      >
        <div
          className={[
            'presentation-stage mx-auto',
            navVisible ? 'presentation-stage--framed' : 'presentation-stage--immersive',
            isDayMode ? 'presentation-stage--day' : 'presentation-stage--night',
          ].join(' ')}
        >
          <AnimatePresence custom={direction} initial={false} mode="wait">
            <motion.section
              key={activeSlide.id}
              animate="center"
              className="h-full"
              custom={direction}
              exit="exit"
              initial="enter"
              transition={transitionConfig}
              variants={slideVariants}
            >
              <SlideComponent />
            </motion.section>
          </AnimatePresence>
        </div>
      </main>

      <ProgressRail
        activeIndex={activeIndex}
        navVisible={navVisible}
        onSelect={goToSlide}
        themeMode={themeMode}
        slides={slides}
      />

    </div>
    </ThemeModeContext.Provider>
  )
}

export default App
