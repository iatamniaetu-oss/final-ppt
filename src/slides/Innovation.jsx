import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  BrainCircuit,
  Cloud,
  Database,
  LayoutDashboard,
  Link2,
  Navigation,
  Smartphone,
  TrendingUp,
  UserCheck,
} from 'lucide-react'
import { getPageContent } from '../data/content'

const page = getPageContent('innovation')

const ICONS = {
  Smartphone,
  Navigation,
  BrainCircuit,
  LayoutDashboard,
  UserCheck,
  Database,
  Cloud,
  Link2,
  TrendingUp,
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
})

const cardMotionStates = {
  normal: {
    scale: 1,
    opacity: 1,
    filter: 'blur(0px)',
    zIndex: 1,
  },
  focused: {
    scale: 1.045,
    opacity: 1,
    filter: 'blur(0px)',
    zIndex: 20,
    boxShadow: '0 24px 70px rgba(120, 245, 189, 0.16)',
  },
  locked: {
    scale: 1.055,
    opacity: 1,
    filter: 'blur(0px)',
    zIndex: 22,
    boxShadow:
      '0 28px 88px rgba(120, 245, 189, 0.19), 0 0 0 1px rgba(120, 245, 189, 0.16), inset 0 1px 0 rgba(255,255,255,0.06)',
  },
  dimmed: {
    scale: 0.985,
    opacity: 0.34,
    filter: 'blur(2.5px)',
    zIndex: 0,
  },
}

const capabilities = [
  {
    id: '01',
    title: 'اقتراح المسار الأنسب',
    detail: 'تجميع نقطة الانطلاق، الوجهة، المحطات المتاحة، والوقت المتوقع في قرار واحد واضح للمسافر.',
    value: 'قرار أسرع',
    icon: 'Navigation',
    tint: 'mint',
  },
  {
    id: '02',
    title: 'تتبع لحظي للرحلات',
    detail: 'عرض حالة الحافلة ووقت الوصول المتوقع مع تنبيهات مباشرة عند التأخير أو تغيير مسار الرحلة.',
    value: 'شفافية أعلى',
    icon: 'Smartphone',
    tint: 'blue',
  },
  {
    id: '03',
    title: 'منصة SaaS متعددة الشركات',
    detail: 'كل شركة نقل تعمل داخل فضاء مستقل، بينما يستفيد النظام من بنية واحدة قابلة للتوسع والإدارة.',
    value: 'توسع منظم',
    icon: 'Cloud',
    tint: 'cyan',
  },
  {
    id: '04',
    title: 'تحليل الطلب والتسعير',
    detail: 'قراءة أوقات الذروة والخطوط الأكثر طلبا لدعم قرارات التسعير وتوزيع الرحلات بذكاء.',
    value: 'تشغيل أذكى',
    icon: 'BrainCircuit',
    tint: 'gold',
  },
  {
    id: '05',
    title: 'مؤشر ثقة للخدمة',
    detail: 'تقييم الشركات والسائقين حسب الالتزام بالمواعيد، جودة الرحلة، وتجربة المسافرين.',
    value: 'ثقة قابلة للقياس',
    icon: 'UserCheck',
    tint: 'purple',
  },
  {
    id: '06',
    title: 'Scalable Architecture',
    detail: 'بنية سحابية مرنة تسمح بإضافة شركات نقل، خدمات، وميزات جديدة بسهولة مع نمو المنصة.',
    value: 'نمو قابل للتوسع',
    icon: 'Database',
    tint: 'mint',
  },
]

const tints = {
  mint: {
    text: 'text-safarii-mint',
    bg: 'bg-safarii-mint/[0.08]',
    border: 'border-safarii-mint/25',
    line: 'from-safarii-mint/80',
  },
  blue: {
    text: 'text-sky-300',
    bg: 'bg-sky-400/[0.08]',
    border: 'border-sky-300/20',
    line: 'from-sky-300/80',
  },
  cyan: {
    text: 'text-cyan-300',
    bg: 'bg-cyan-300/[0.08]',
    border: 'border-cyan-300/20',
    line: 'from-cyan-300/80',
  },
  gold: {
    text: 'text-safarii-gold',
    bg: 'bg-safarii-gold/[0.08]',
    border: 'border-safarii-gold/25',
    line: 'from-safarii-gold/80',
  },
  purple: {
    text: 'text-violet-300',
    bg: 'bg-violet-300/[0.08]',
    border: 'border-violet-300/20',
    line: 'from-violet-300/80',
  },
}

function CapabilityCard({ item, index, stateName, onFocusStart, onFocusEnd, onPointerDown }) {
  const Icon = ICONS[item.icon] ?? Link2
  const tint = tints[item.tint] ?? tints.mint
  const motionState = cardMotionStates[stateName ?? 'normal'] ?? cardMotionStates.normal

  return (
    <motion.article
      initial={fadeUp(0.18 + index * 0.05).initial}
      animate={{ ...fadeUp(0.18 + index * 0.05).animate, ...motionState }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className={`innovation-card relative min-h-[6.15rem] cursor-pointer overflow-hidden rounded-2xl border ${tint.border} ${tint.bg} p-3.5`}
      onMouseEnter={onFocusStart}
      onMouseLeave={onFocusEnd}
      onPointerEnter={onFocusStart}
      onPointerLeave={onFocusEnd}
      onPointerDown={onPointerDown}
      whileHover={stateName === 'normal' ? { scale: 1.025, y: -2 } : undefined}
    >
      <div className={`absolute inset-x-3 top-0 h-px bg-gradient-to-l ${tint.line} to-transparent`} />
      <div className="flex items-start justify-between gap-3">
        <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border ${tint.border} ${tint.bg}`}>
          <Icon className={tint.text} size={16} strokeWidth={2} />
        </div>
        <span className={`rounded-full border ${tint.border} px-2 py-0.5 text-[0.64rem] font-black ${tint.text}`}>
          {item.id}
        </span>
      </div>
      <h3 className="arabic mt-2 text-[0.95rem] font-black leading-snug text-safarii-ivory">
        {item.title}
      </h3>
      <p className="arabic mt-1 text-[0.74rem] font-semibold leading-relaxed text-safarii-smoke/84">
        {item.detail}
      </p>
      <div className={`mt-2 inline-flex rounded-full border ${tint.border} bg-black/10 px-2.5 py-0.5 text-[0.66rem] font-black ${tint.text}`}>
        {item.value}
      </div>
    </motion.article>
  )
}

function Innovation() {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [lockedIndex, setLockedIndex] = useState(null)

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

  const focusIndex = lockedIndex ?? hoveredIndex

  return (
    <div className="deck-slide overflow-hidden" dir="rtl" onClick={(event) => {
      if (event.target === event.currentTarget) {
        setHoveredIndex(null)
        setLockedIndex(null)
      }
    }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            'linear-gradient(135deg, rgba(120,245,189,0.08) 0%, transparent 30%),' +
            'radial-gradient(ellipse 58% 48% at 18% 18%, rgba(216,179,92,0.055) 0%, transparent 70%),' +
            'radial-gradient(ellipse 50% 45% at 86% 76%, rgba(34,211,238,0.05) 0%, transparent 72%)',
        }}
      />
      <div className="soft-grid pointer-events-none absolute inset-0 opacity-[0.13]" />
      {focusIndex !== null ? (
        <div className="pointer-events-none absolute inset-0 bg-black/35 backdrop-blur-[2px]" />
      ) : null}

      <div className="relative z-10 flex h-full flex-col px-8 py-5 xl:px-12">
        <motion.header {...fadeUp(0)} className="mb-3">
          <div className="ml-auto w-fit max-w-2xl text-right">
            <span className="eyebrow-chip mb-2 inline-block">{page.header.eyebrow}</span>
            <h1 className="arabic text-[1.65rem] font-black leading-tight text-safarii-ivory xl:text-[2.05rem]">
              ما الذي يجعل <span className="ltr-inline text-safarii-mint">SAFARII</span> مبتكرا؟
            </h1>
            <p className="arabic mt-2 max-w-2xl text-[0.84rem] font-bold leading-relaxed text-safarii-smoke/76">
              الانتقال من تطبيق حجز منفصل إلى منظومة تشغيل ذكية تربط المسافر، السائق، شركة النقل، والقرار الإداري.
            </p>
          </div>
        </motion.header>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.section
            {...fadeUp(0.08)}
            className="relative flex min-h-0 flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.045] p-5 shadow-spatial"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-safarii-mint/65 via-safarii-gold/40 to-transparent" />
            <div>
              <p className="font-mono text-[0.7rem] font-black uppercase tracking-[0.18em] text-safarii-gold/80">
                Operating ecosystem
              </p>
              <h2 className="arabic mt-3 text-[1.42rem] font-black leading-[1.22] text-safarii-ivory xl:text-[1.72rem]">
                منصة واحدة تحول بيانات الرحلات إلى قرارات تشغيل قابلة للتنفيذ
              </h2>
              <p className="arabic mt-3 text-[0.86rem] font-semibold leading-relaxed text-safarii-smoke/80">
                القيمة الأساسية لا تظهر في شاشة الحجز فقط؛ تظهر عندما تصبح الرحلة قابلة للتتبع، والشركة قابلة للقياس، والطلب قابلا للتحليل.
              </p>
            </div>

            <div className="mt-5 space-y-3">
              {[
                ['المسافر', 'حجز واضح، تتبع، تنبيهات'],
                ['شركة النقل', 'لوحة تحكم، مقاعد، سائقون، رحلات'],
                ['النظام', 'بيانات، مؤشرات، قرارات تسعير وتوسيع'],
              ].map(([label, detail], index) => (
                <motion.div
                  key={label}
                  {...fadeUp(0.16 + index * 0.06)}
                  className="grid grid-cols-[5.4rem_1fr] items-center gap-3 rounded-2xl border border-white/[0.07] bg-black/10 px-3 py-2.5"
                >
                  <span className="arabic rounded-xl border border-safarii-mint/18 bg-safarii-mint/[0.07] px-2 py-1 text-center text-[0.76rem] font-black text-safarii-mint">
                    {label}
                  </span>
                  <p className="arabic text-[0.74rem] font-bold leading-relaxed text-safarii-ivory/78">
                    {detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div {...fadeUp(0.38)} className="mt-4 grid grid-cols-3 gap-2">
              {['Realtime', 'SaaS', 'Trust'].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-safarii-gold/18 bg-safarii-gold/[0.06] px-3 py-2 text-center font-mono text-[0.68rem] font-black uppercase tracking-[0.08em] text-safarii-gold/85"
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.section>

          <section className="innovation-card-grid grid min-h-0 grid-cols-1 gap-2.5 sm:grid-cols-2">
            {capabilities.map((item, index) => {
              const isFocused = focusIndex === index
              const isDimmed = focusIndex !== null && !isFocused
              const isLocked = lockedIndex === index
              const stateName = isLocked ? 'locked' : isFocused ? 'focused' : isDimmed ? 'dimmed' : 'normal'

              return (
                <CapabilityCard
                  key={item.id}
                  item={item}
                  index={index}
                  stateName={stateName}
                  onFocusStart={() => {
                    if (lockedIndex === null) setHoveredIndex(index)
                  }}
                  onFocusEnd={() => {
                    if (lockedIndex === null) setHoveredIndex(null)
                  }}
                  onPointerDown={(event) => {
                    event.stopPropagation()
                    setLockedIndex((current) => (current === index ? null : index))
                    setHoveredIndex(index)
                  }}
                />
              )
            })}
          </section>
        </div>
      </div>
    </div>
  )
}

export default Innovation
