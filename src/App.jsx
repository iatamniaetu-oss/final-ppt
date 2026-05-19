import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'
import TopNav from './components/TopNav'
import ProgressRail from './components/ProgressRail'
import { slides } from './data/slides'
import './App.css'

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 56 : -56,
    scale: 0.985,
    filter: 'blur(10px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -40 : 40,
    scale: 0.99,
    filter: 'blur(8px)',
  }),
}

function App() {
  const [[activeIndex, direction], setSlide] = useState([0, 0])
  const [navVisible, setNavVisible] = useState(true)
  const activeSlide = slides[activeIndex]
  const SlideComponent = activeSlide.component

  const goToSlide = useCallback((nextIndex) => {
    setSlide(([currentIndex]) => {
      const clampedIndex = Math.min(Math.max(nextIndex, 0), slides.length - 1)
      if (clampedIndex === currentIndex) {
        return [currentIndex, 0]
      }

      return [clampedIndex, clampedIndex > currentIndex ? 1 : -1]
    })
  }, [])

  const goNext = useCallback(() => {
    setSlide(([currentIndex]) => [Math.min(currentIndex + 1, slides.length - 1), 1])
  }, [])

  const goPrevious = useCallback(() => {
    setSlide(([currentIndex]) => [Math.max(currentIndex - 1, 0), -1])
  }, [])

  const resetPresentation = useCallback(() => {
    setSlide(([currentIndex]) => [0, currentIndex === 0 ? 0 : -1])
  }, [])

  const toggleNavigationUi = useCallback(() => {
    setNavVisible((visible) => !visible)
  }, [])

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.()
      return
    }

    await document.exitFullscreen?.()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        goNext()
      }

      if (event.key === 'ArrowLeft') {
        goPrevious()
      }

      if (event.key === 'h' || event.key === 'H') {
        toggleNavigationUi()
      }

      if (event.key === 'r' || event.key === 'R') {
        resetPresentation()
      }

      if (event.key === 'f' || event.key === 'F') {
        void toggleFullscreen()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrevious, resetPresentation, toggleFullscreen, toggleNavigationUi])

  const progress = useMemo(
    () => Math.round(((activeIndex + 1) / slides.length) * 100),
    [activeIndex],
  )

  return (
    <div className="presentation-frame cinematic-shell relative h-screen w-screen overflow-hidden" dir="rtl">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/50 to-transparent" />

      <TopNav
        currentIndex={activeIndex}
        navVisible={navVisible}
        progress={progress}
        section={activeSlide.section}
        slideCount={slides.length}
        title={activeSlide.title}
      />

      <main
        className={[
          'presentation-main relative z-10 flex h-full items-center',
          navVisible ? 'presentation-main--framed' : 'presentation-main--immersive',
        ].join(' ')}
      >
        <div
          className={[
            'presentation-stage mx-auto',
            navVisible ? 'presentation-stage--framed' : 'presentation-stage--immersive',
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
              transition={{
                duration: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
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
        slides={slides}
      />
    </div>
  )
}

export default App
