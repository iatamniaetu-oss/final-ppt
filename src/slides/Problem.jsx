import { motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getPageContent } from '../data/content'

const page = getPageContent('problem-solution')

const containerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
}

const headerVariants = {
  initial: { opacity: 0, y: -18, filter: 'blur(6px)' },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.62, ease: [0.16, 1, 0.3, 1] },
  },
}

const tabVariants = {
  initial: { opacity: 0, y: 10, filter: 'blur(4px)' },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
}

const footerVariants = {
  initial: { opacity: 0, y: 12, filter: 'blur(4px)' },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1], delay: 0.1 },
  },
}

const rowMotionVariants = {
  normal: {
    scale: 1,
    opacity: 1,
    filter: 'blur(0px)',
    zIndex: 1,
  },
  focused: {
    scale: 1.035,
    opacity: 1,
    filter: 'blur(0px)',
    zIndex: 20,
    boxShadow: '0 25px 80px rgba(34, 197, 94, 0.18)',
  },
  locked: {
    scale: 1.04,
    opacity: 1,
    filter: 'blur(0px)',
    zIndex: 20,
    boxShadow:
      '0 26px 90px rgba(34, 197, 94, 0.22), 0 0 0 1px rgba(120, 245, 189, 0.14), inset 0 1px 0 rgba(255,255,255,0.04)',
  },
  dimmed: {
    scale: 0.985,
    opacity: 0.35,
    filter: 'blur(3px)',
    zIndex: 0,
  },
}

const slideShellClass =
  'relative z-10 grid h-full min-h-0 grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-y-2.5 px-7 py-4 xl:px-10 xl:py-5'

const headerTabsGridClass =
  'grid grid-cols-[minmax(0,1fr)_52px_minmax(0,1fr)_42px] items-center gap-x-3'

const rowGridClass =
  'group relative grid min-h-[86px] grid-cols-[minmax(0,1fr)_52px_minmax(0,1fr)_42px] items-stretch overflow-hidden rounded-[1.18rem] border border-white/[0.05] bg-white/[0.025] shadow-[0_12px_36px_rgba(0,0,0,0.24)] backdrop-blur-[24px] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.09] hover:shadow-[0_18px_54px_rgba(0,0,0,0.34)]'

const tabBaseClass =
  'flex h-[2rem] items-center justify-center rounded-full border px-4 text-[0.76rem] font-black backdrop-blur-xl'

const panelBaseClass =
  'relative flex h-full min-w-0 items-center overflow-hidden px-4 py-2.5'

function Problem() {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [lockedIndex, setLockedIndex] = useState(null)

  const focusIndex = lockedIndex ?? hoveredIndex

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setHoveredIndex(null)
        setLockedIndex(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const clearFocus = () => {
    setHoveredIndex(null)
    setLockedIndex(null)
  }

  const handleRowEnter = (index) => {
    if (lockedIndex === null) {
      setHoveredIndex(index)
    }
  }

  const handleRowLeave = () => {
    if (lockedIndex === null) {
      setHoveredIndex(null)
    }
  }

  const handleRowPress = (index) => {
    setLockedIndex((current) => (current === index ? null : index))
    setHoveredIndex(index)
  }

  return (
    <div className="deck-slide overflow-hidden" dir="rtl" onClick={(event) => {
      if (event.target === event.currentTarget) {
        clearFocus()
      }
    }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            'radial-gradient(circle at 16% 14%, rgba(120, 245, 189, 0.10) 0%, transparent 34%),' +
            'radial-gradient(circle at 86% 18%, rgba(120, 245, 189, 0.05) 0%, transparent 28%),' +
            'radial-gradient(circle at 84% 82%, rgba(239, 68, 68, 0.09) 0%, transparent 38%),' +
            'radial-gradient(circle at 14% 82%, rgba(239, 68, 68, 0.03) 0%, transparent 28%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.08) 0.4px, transparent 0.4px)',
          backgroundSize: '72px 72px, 72px 72px, 3px 3px',
          backgroundPosition: '0 0, 0 0, 0 0',
        }}
      />
      <div className="soft-grid pointer-events-none absolute inset-0 opacity-[0.08]" />

      {focusIndex !== null ? (
        <div className="pointer-events-none absolute inset-0 bg-black/35 backdrop-blur-[2px]" />
      ) : null}

      <motion.div
        animate="animate"
        className={slideShellClass}
        initial="initial"
        variants={containerVariants}
      >
        <motion.div
          className="relative overflow-hidden rounded-[1.65rem] border border-white/[0.05] bg-white/[0.02] px-5 py-3.5 text-right shadow-[0_18px_54px_rgba(0,0,0,0.18)] backdrop-blur-2xl"
          variants={headerVariants}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_22%,rgba(120,245,189,0.11),transparent_36%),radial-gradient(circle_at_18%_82%,rgba(239,68,68,0.07),transparent_38%)]" />
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" />

          <div className="relative mr-0 flex w-fit max-w-[38rem] flex-col items-start gap-2 text-right">
            <span className="eyebrow-chip border-safarii-mint/30 bg-[linear-gradient(90deg,rgba(16,56,38,0.92),rgba(9,35,24,0.92))] text-safarii-mint shadow-[0_0_0_1px_rgba(120,245,189,0.08),0_0_20px_rgba(120,245,189,0.08)]">
              {page.header.eyebrow}
            </span>
            <h1 className="arabic text-[1.34rem] font-black leading-tight text-white xl:text-[1.6rem]">
              {page.header.title}
            </h1>
            <p className="arabic max-w-[37rem] text-right text-[0.76rem] font-semibold leading-relaxed text-safarii-smoke/68">
              {page.header.context}
            </p>
          </div>
        </motion.div>

        <motion.div className={headerTabsGridClass} dir="ltr" variants={tabVariants}>
          <div className="col-start-1 col-end-2">
            <div className={`${tabBaseClass} border-safarii-mint/20 bg-emerald-950/[0.10] text-safarii-mint/92 shadow-[0_0_0_1px_rgba(120,245,189,0.06)]`}>
              <span>{page.columns.solution}</span>
            </div>
          </div>

          <div className="col-start-2 col-end-3 flex items-center justify-center">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/14 to-transparent" />
          </div>

          <div className="col-start-3 col-end-4">
            <div className={`${tabBaseClass} border-red-500/20 bg-red-950/[0.10] text-red-300/92 shadow-[0_0_0_1px_rgba(239,68,68,0.05)]`}>
              <span>{page.columns.problem}</span>
            </div>
          </div>

          <div className="col-start-4 col-end-5" />
        </motion.div>

        <div className="grid min-h-0 grid-rows-5 gap-2 xl:gap-2.5">
          {page.rows.map((row, index) => {
            const isFocused = focusIndex === index
            const isDimmed = focusIndex !== null && !isFocused
            const isLocked = lockedIndex === index
            const state = isLocked ? 'locked' : isFocused ? 'focused' : isDimmed ? 'dimmed' : 'normal'

            return (
            <motion.div
              key={row.num}
              animate={state}
              className={rowGridClass}
              custom={index}
              dir="ltr"
              onPointerDown={() => handleRowPress(index)}
              onMouseEnter={() => handleRowEnter(index)}
              onMouseLeave={handleRowLeave}
              variants={rowMotionVariants}
              whileHover={lockedIndex === null ? { scale: 1.02, y: -1.5 } : undefined}
              transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'relative',
                zIndex: isFocused ? 20 : focusIndex !== null ? 1 : 1,
                pointerEvents: focusIndex !== null && !isFocused ? 'none' : 'auto',
                cursor: 'pointer',
              }}
            >
              <div className={`${panelBaseClass} border-r border-white/[0.05] bg-[linear-gradient(135deg,rgba(9,40,26,0.78),rgba(8,18,13,0.9))]`}>
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_50%,rgba(120,245,189,0.10),transparent_72%)]" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-safarii-mint/18 to-transparent" />

                <div className="relative ml-auto flex min-w-0 flex-col items-end text-right" dir="rtl">
                  <div className="min-w-0 max-w-[20.5rem]">
                    <h3 className="arabic text-[1.02rem] font-black leading-[1.22] text-white xl:text-[1.08rem]">
                      {row.solution.title}
                    </h3>
                  </div>

                </div>
              </div>

              <div className="relative flex items-center justify-center bg-white/[0.01]">
                <div className="absolute inset-y-3 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/12 to-transparent" />
                <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#07120c]/92 shadow-[0_0_16px_rgba(0,0,0,0.28)]">
                  <ChevronLeft className="text-white/30" size={14} />
                </div>
              </div>

              <div className={`${panelBaseClass} border-l border-white/[0.05] bg-[linear-gradient(135deg,rgba(52,20,20,0.54),rgba(22,10,11,0.88))]`}>
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(239,68,68,0.10),transparent_72%)]" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/18 to-transparent" />

                <div className="flex min-w-0 flex-1 items-center justify-start" dir="rtl">
                  <div className="min-w-0 max-w-[21rem] text-right">
                    <h3 className="arabic text-[1.02rem] font-black leading-[1.22] text-white xl:text-[1.08rem]">
                      {row.problem.title}
                    </h3>
                    <p className="arabic mt-1 text-[0.74rem] font-semibold leading-[1.5] text-red-100/64 xl:text-[0.78rem]">
                      {row.problem.description}
                    </p>
                  </div>

                </div>
              </div>

              <div className="flex items-center justify-center px-1 text-right">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] font-mono text-[0.72rem] font-semibold tracking-[0.08em] text-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] select-none">
                  {row.num}
                </span>
              </div>
            </motion.div>
          )})}
        </div>

        <motion.div className="h-2" variants={footerVariants} />
      </motion.div>
    </div>
  )
}

export default Problem
