import { AnimatePresence, motion } from 'framer-motion'

/**
 * PresenterMode — overlay activated by pressing 'P'.
 * Shows: current slide number, next slide preview info,
 * speaker notes, and a progress bar.
 * Press P or Escape to close.
 */
function PresenterMode({ active, slides, activeIndex, onClose, themeMode }) {
  if (!active) return null

  const current = slides[activeIndex]
  const next = slides[activeIndex + 1] ?? null
  const progress = Math.round(((activeIndex + 1) / slides.length) * 100)
  const isDayMode = themeMode === 'day'

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          animate={{ opacity: 1 }}
          className={`fixed inset-0 z-[60] flex items-stretch backdrop-blur-2xl ${isDayMode ? 'bg-[#f4f1e8]/96 text-slate-900' : 'bg-[#020a04]/95'}`}
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* ── LEFT: Current slide info ── */}
          <div className={`flex flex-1 flex-col justify-between border-r p-10 xl:p-14 ${isDayMode ? 'border-slate-300/70' : 'border-white/[0.07]'}`}>
            {/* Header */}
            <div>
              <div className="mb-2 flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-[0.65rem] font-semibold tracking-widest uppercase ${isDayMode ? 'bg-emerald-500/12 text-emerald-700' : 'bg-safarii-mint/15 text-safarii-mint'}`}>
                  وضع العرض
                </span>
                <span className={`text-[0.65rem] tracking-widest uppercase ${isDayMode ? 'text-slate-600/70' : 'text-safarii-smoke/40'}`}>Presenter View</span>
              </div>

              {/* Slide number + section */}
              <div className="mt-8 flex items-end gap-4">
                <span
                  className={`font-display font-bold ${isDayMode ? 'text-emerald-800/15' : 'text-safarii-mint/20'}`}
                  style={{ fontSize: 'clamp(5rem, 10vw, 9rem)', lineHeight: 1 }}
                >
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <div className="pb-3" dir="rtl">
                  <p className={`mb-1 text-[0.7rem] tracking-widest uppercase ${isDayMode ? 'text-slate-600/70' : 'text-safarii-smoke/50'}`}>
                    {current.section}
                  </p>
                  <p className={`arabic text-xl font-semibold xl:text-2xl ${isDayMode ? 'text-slate-900' : 'text-safarii-ivory'}`}>
                    {current.title}
                  </p>
                </div>
              </div>

              {/* Speaker notes */}
              <div className={`mt-8 rounded-2xl border p-6`} dir="rtl">
                <p className={`mb-3 text-[0.62rem] tracking-widest uppercase ${isDayMode ? 'text-amber-700/70' : 'text-safarii-gold/60'}`}>
                  ملاحظات المقدّم
                </p>
                <p className={`arabic text-[0.95rem] leading-[1.9] xl:text-[1rem] ${isDayMode ? 'text-slate-700' : 'text-safarii-smoke'}`}>
                  {current.notes ?? 'لا توجد ملاحظات لهذه الشريحة.'}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <div className={`flex justify-between text-[0.65rem] ${isDayMode ? 'text-slate-500' : 'text-safarii-smoke/40'}`} dir="ltr">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className={`h-1 overflow-hidden rounded-full ${isDayMode ? 'bg-slate-300' : 'bg-white/[0.06]'}`}>
                <motion.div
                  animate={{ width: `${progress}%` }}
                  className={`h-full rounded-full ${isDayMode ? 'bg-gradient-to-r from-emerald-700 to-emerald-500' : 'bg-gradient-to-r from-safarii-mint/60 to-safarii-mint'}`}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
              </div>
              <p className={`text-[0.62rem] ${isDayMode ? 'text-slate-500' : 'text-safarii-smoke/30'}`} dir="ltr">
                {activeIndex + 1} / {slides.length}
              </p>
            </div>
          </div>

          {/* ── RIGHT: Next slide + controls ── */}
          <div className="flex w-[340px] shrink-0 flex-col justify-between p-8 xl:w-[400px] xl:p-10">
            {/* Next slide preview */}
            <div>
              <p className={`mb-4 text-[0.62rem] tracking-widest uppercase ${isDayMode ? 'text-slate-500' : 'text-safarii-smoke/40'}`}>التالية</p>
              {next ? (
                <div className={`overflow-hidden rounded-2xl border ${isDayMode ? 'border-slate-300 bg-white/70' : 'border-white/[0.08] bg-white/[0.03]'}`}>
                  <div className="flex aspect-video items-center justify-center p-6" dir="rtl">
                    <div className="text-center">
                      <p className={`mb-2 text-[0.58rem] tracking-widest uppercase ${isDayMode ? 'text-slate-500' : 'text-safarii-smoke/40'}`}>
                        {next.section}
                      </p>
                      <p className={`arabic text-sm font-semibold ${isDayMode ? 'text-slate-900' : 'text-safarii-ivory/80'}`}>
                        {next.title}
                      </p>
                      <div className={`mx-auto mt-4 h-px w-12 ${isDayMode ? 'bg-emerald-600/25' : 'bg-safarii-mint/30'}`} />
                      <p className={`mt-3 font-mono text-[0.6rem] ${isDayMode ? 'text-slate-500' : 'text-safarii-smoke/30'}`}>
                        {String(activeIndex + 2).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className={`flex aspect-video items-center justify-center rounded-2xl border ${isDayMode ? 'border-slate-300 bg-white/60' : 'border-white/[0.05] bg-white/[0.02]'}`}>
                  <p className={`arabic text-sm ${isDayMode ? 'text-slate-500' : 'text-safarii-smoke/30'}`}>نهاية العرض</p>
                </div>
              )}
            </div>

            {/* Keyboard shortcuts */}
            <div className="space-y-3" dir="ltr">
              <p className={`mb-4 text-[0.6rem] tracking-widest uppercase ${isDayMode ? 'text-slate-500' : 'text-safarii-smoke/30'}`}>Shortcuts</p>
              {[
                ['→ / ←', 'التنقل بين الشرائح'],
                ['F', 'ملء الشاشة'],
                ['H', 'إخفاء / إظهار الشريط'],
                ['R', 'الرجوع للبداية'],
                ['P', 'وضع المقدم'],
                ['U', 'الوضع النهاري / الليلي'],
              ].map(([key, desc]) => (
                <div key={key} className="flex items-center justify-between">
                  <kbd className={`rounded-md border px-2 py-0.5 font-mono text-[0.62rem] ${isDayMode ? 'border-slate-300 bg-white/85 text-emerald-800' : 'border-white/[0.1] bg-white/[0.06] text-safarii-mint/80'}`}>
                    {key}
                  </kbd>
                  <span className={`arabic text-[0.72rem] ${isDayMode ? 'text-slate-600' : 'text-safarii-smoke/50'}`}>{desc}</span>
                </div>
              ))}

              {/* Close button */}
              <button
                className={`mt-6 w-full rounded-xl border py-2.5 text-[0.72rem] transition ${isDayMode ? 'border-slate-300 bg-white/75 text-slate-700 hover:bg-white hover:text-slate-900' : 'border-white/[0.08] bg-white/[0.04] text-safarii-smoke/60 hover:bg-white/[0.08] hover:text-safarii-ivory'}`}
                onClick={onClose}
              >
                إغلاق وضع العرض (P / Esc)
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PresenterMode
