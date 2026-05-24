import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { BarChart3, Building2, CalendarCheck, Handshake, MapPinned, Megaphone, Rocket, Route, UsersRound } from 'lucide-react'
import { getPageContent } from '../data/content'

const page = getPageContent('market-gtm')

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
})

const launchFocus = [
  {
    label: 'نقطة الانطلاق',
    title: 'ولاية واحدة وخط نقل واضح',
    points: ['نطاق صغير يسهل قياسه', 'شركات نقل يمكن متابعتها عن قرب', 'جمهور يستخدم الخط بشكل متكرر'],
    icon: MapPinned,
  },
  {
    label: 'أول شريحة مستخدمين',
    title: 'مسافرون متكررون لاستخدام يومي',
    points: ['الطلبة والعمال', 'المسافرون بين الولايات القريبة', 'مستخدمون يعطون ملاحظات بسرعة'],
    icon: UsersRound,
  },
]

const entryPlan = [
  { num: '01', title: 'اختيار خط تجريبي', detail: 'خط واضح بحركة يومية قابلة للقياس', icon: Route },
  { num: '02', title: 'توقيع شركاء تشغيل', detail: 'بدء التعاون مع 2 إلى 3 شركات نقل', icon: Handshake },
  { num: '03', title: 'حملة ركاب موجهة', detail: 'تركيز على الطلبة والعمال والمسافرين المتكررين', icon: Megaphone },
  { num: '04', title: 'تشغيل وقياس لمدة شهر', detail: 'متابعة الاستخدام، الالتزام، وتكرار الحجز', icon: CalendarCheck },
  { num: '05', title: 'قرار التوسع', detail: 'إضافة خط أو ولاية جديدة عند تحقق المؤشرات', icon: Rocket },
]

const validationMetrics = [
  ['الشركات', 'عدد الشركاء النشطين أسبوعياً'],
  ['الركاب', 'نسبة المستخدمين العائدين للحجز'],
  ['التشغيل', 'التزام الرحلات وتحديثاتها'],
  ['النمو', 'تكلفة اكتساب المستخدم مقابل الاستخدام'],
]

const channels = [
  { title: 'شركات النقل', detail: 'بيع مباشر وعروض تجربة محدودة', icon: Building2 },
  { title: 'نقاط الانطلاق', detail: 'تعريف ميداني داخل المحطات', icon: MapPinned },
  { title: 'مجتمعات يومية', detail: 'طلبة، عمال، ومجموعات سفر متكررة', icon: UsersRound },
]

const focusMotion = {
  normal: { scale: 1, opacity: 1, filter: 'blur(0px)', zIndex: 1 },
  focused: {
    scale: 1.11,
    opacity: 1,
    filter: 'blur(0px)',
    zIndex: 20,
    boxShadow: '0 28px 86px rgba(120, 245, 189, 0.17), 0 0 0 1px rgba(120, 245, 189, 0.14)',
  },
  locked: {
    scale: 1.13,
    opacity: 1,
    filter: 'blur(0px)',
    zIndex: 24,
    boxShadow: '0 34px 105px rgba(120, 245, 189, 0.20), 0 0 0 1px rgba(120, 245, 189, 0.18)',
  },
  dimmed: { scale: 0.985, opacity: 0.32, filter: 'blur(2px)', zIndex: 0 },
}

function LaunchCard({ item, index, stateName, ...focusEvents }) {
  const Icon = item.icon
  const baseFade = fadeUp(0.1 + index * 0.08)

  return (
    <motion.article
      initial={baseFade.initial}
      animate={{ ...baseFade.animate, ...(focusMotion[stateName] ?? focusMotion.normal) }}
      transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-1 cursor-pointer flex-col justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4"
      {...focusEvents}
    >
      <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-l from-safarii-mint/45 to-transparent" />
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="arabic text-[0.74rem] font-black text-safarii-mint">{item.label}</p>
        <div className="grid h-9 w-9 place-items-center rounded-xl border border-safarii-mint/20 bg-safarii-mint/[0.08] text-safarii-mint">
          <Icon size={17} strokeWidth={1.9} />
        </div>
      </div>
      <h2 className="arabic mt-2 text-[1.08rem] font-black leading-snug text-safarii-ivory">
        {item.title}
      </h2>
      <div className="mt-3 space-y-1.5">
        {item.points.map((point) => (
          <div key={point} className="flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-safarii-mint" />
            <p className="arabic text-[0.78rem] font-semibold leading-relaxed text-safarii-smoke/80">
              {point}
            </p>
          </div>
        ))}
      </div>
    </motion.article>
  )
}

function ChannelCard({ channel, index, stateName, ...focusEvents }) {
  const Icon = channel.icon
  const baseFade = fadeUp(0.18 + index * 0.08)

  return (
    <motion.article
      initial={baseFade.initial}
      animate={{ ...baseFade.animate, ...(focusMotion[stateName] ?? focusMotion.normal) }}
      transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
      className="relative cursor-pointer rounded-2xl border border-white/[0.08] bg-black/10 px-3.5 py-3"
      {...focusEvents}
    >
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="arabic text-[0.9rem] font-black text-safarii-ivory">{channel.title}</h3>
        <Icon className="shrink-0 text-safarii-mint" size={17} strokeWidth={1.9} />
      </div>
      <p className="arabic text-[0.72rem] font-semibold leading-relaxed text-safarii-smoke/72">{channel.detail}</p>
    </motion.article>
  )
}

function PlanStep({ step, index, stateName, ...focusEvents }) {
  const Icon = step.icon
  const baseFade = fadeUp(0.14 + index * 0.055)

  return (
    <motion.article
      initial={baseFade.initial}
      animate={{ ...baseFade.animate, ...(focusMotion[stateName] ?? focusMotion.normal) }}
      transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
      className="relative grid cursor-pointer grid-cols-[2.3rem_1fr] items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-3.5 py-3"
      {...focusEvents}
    >
      <div className="grid h-9 w-9 place-items-center rounded-xl border border-safarii-mint/20 bg-safarii-mint/[0.08] text-safarii-mint">
        <Icon size={17} strokeWidth={1.9} />
      </div>
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-3">
          <h3 className="arabic text-[0.9rem] font-black leading-snug text-safarii-ivory">
            {step.title}
          </h3>
          <span className="font-mono text-[0.68rem] font-black text-safarii-mint/75">{step.num}</span>
        </div>
        <p className="arabic mt-0.5 text-[0.72rem] font-semibold leading-relaxed text-safarii-smoke/72">
          {step.detail}
        </p>
      </div>
    </motion.article>
  )
}

function MarketGtm() {
  const [hoveredKey, setHoveredKey] = useState(null)
  const [lockedKey, setLockedKey] = useState(null)
  const focusKey = lockedKey ?? hoveredKey

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setHoveredKey(null)
        setLockedKey(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const focusHandlers = (key) => {
    const isFocused = focusKey === key
    const isDimmed = focusKey !== null && !isFocused
    const isLocked = lockedKey === key

    return {
      stateName: isLocked ? 'locked' : isFocused ? 'focused' : isDimmed ? 'dimmed' : 'normal',
      onMouseEnter: () => {
        if (lockedKey === null) setHoveredKey(key)
      },
      onMouseLeave: () => {
        if (lockedKey === null) setHoveredKey(null)
      },
      onPointerEnter: () => {
        if (lockedKey === null) setHoveredKey(key)
      },
      onPointerLeave: () => {
        if (lockedKey === null) setHoveredKey(null)
      },
      onPointerDown: (event) => {
        event.stopPropagation()
        setLockedKey((current) => (current === key ? null : key))
        setHoveredKey(key)
      },
    }
  }

  return (
    <div
      className="deck-slide overflow-hidden"
      dir="rtl"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          setHoveredKey(null)
          setLockedKey(null)
        }
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 50% at 82% 30%, rgba(74,222,128,0.06) 0%, transparent 100%),' +
            'radial-gradient(ellipse 45% 45% at 18% 72%, rgba(96,165,250,0.045) 0%, transparent 100%)',
        }}
      />
      <div className="soft-grid pointer-events-none absolute inset-0 opacity-[0.09]" />
      {focusKey !== null ? (
        <div className="pointer-events-none absolute inset-0 bg-black/30 backdrop-blur-[1.5px]" />
      ) : null}

      <div className="relative z-10 flex h-full flex-col px-10 py-5 xl:px-14 xl:py-6">
        <motion.header {...fadeUp(0)} className="mb-3">
          <div className="mr-0 w-fit max-w-2xl text-right">
            <span className="eyebrow-chip mb-2 inline-block">{page.header.eyebrow}</span>
            <h1 className="arabic text-xl font-black text-safarii-ivory xl:text-2xl">{page.header.title}</h1>
            {page.header.context ? (
              <p className="arabic mt-1.5 max-w-2xl text-right text-[0.76rem] font-semibold leading-relaxed text-safarii-smoke/68">
                {page.header.context}
              </p>
            ) : null}
          </div>
          <motion.div
            animate={{ scaleX: 1, opacity: 1 }}
            className="mt-2.5 origin-right"
            initial={{ scaleX: 0, opacity: 0 }}
            style={{ height: 1, background: 'linear-gradient(to left, rgba(120,245,189,0.45), transparent)' }}
            transition={{ duration: 0.7, delay: 0.05 }}
          />
        </motion.header>

        <div className="grid min-h-0 flex-1 grid-cols-[0.95fr_1.1fr_0.78fr] gap-4">
          <section className="flex min-h-0 flex-col gap-3">
            <motion.p {...fadeUp(0.06)} className="arabic text-[0.72rem] font-black tracking-widest text-safarii-mint/56">
              نطاق الإطلاق الأول
            </motion.p>
            {launchFocus.map((item, index) => (
              <LaunchCard key={item.label} item={item} index={index} {...focusHandlers(`launch-${index}`)} />
            ))}
          </section>

          <section className="flex min-h-0 flex-col gap-2.5">
            <motion.p {...fadeUp(0.06)} className="arabic text-[0.72rem] font-black tracking-widest text-safarii-mint/56">
              خطة الدخول
            </motion.p>
            <div className="grid min-h-0 flex-1 grid-rows-5 gap-2.5">
              {entryPlan.map((step, index) => (
                <PlanStep key={step.num} step={step} index={index} {...focusHandlers(`plan-${index}`)} />
              ))}
            </div>
          </section>

          <section className="flex min-h-0 flex-col gap-3">
            <motion.div
              initial={fadeUp(0.12).initial}
              animate={{ ...fadeUp(0.12).animate, ...(focusMotion[focusHandlers('metrics').stateName] ?? focusMotion.normal) }}
              transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-1 cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-safarii-mint/18 bg-safarii-mint/[0.06] p-5"
              {...focusHandlers('metrics')}
            >
              <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-safarii-mint/[0.10] blur-2xl" />
              <div className="relative">
                <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl border border-safarii-mint/24 bg-black/10 text-safarii-mint">
                  <BarChart3 size={23} strokeWidth={1.8} />
                </div>
                <p className="arabic text-[0.76rem] font-black text-safarii-mint/78">
                  مؤشرات قرار التوسع
                </p>
                <h2 className="arabic mt-2 text-[1.05rem] font-black leading-snug text-safarii-ivory">
                  لا نوسع قبل إثبات الطلب
                </h2>
                <p className="arabic mt-3 text-[0.78rem] font-semibold leading-relaxed text-safarii-smoke/78">
                  قرار الانتقال من خط تجريبي إلى نطاق أوسع يبنى على مؤشرات تشغيل واضحة، وليس على افتراضات.
                </p>
              </div>

              <div className="relative mt-4 grid gap-2">
                {validationMetrics.map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/[0.08] bg-black/10 px-3 py-2">
                    <p className="arabic text-[0.84rem] font-black leading-none text-safarii-mint">{value}</p>
                    <p className="arabic mt-1 text-[0.68rem] font-bold leading-snug text-safarii-smoke/74">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              {...fadeUp(0.42)}
              className="rounded-2xl border border-safarii-gold/16 bg-safarii-gold/[0.055] px-4 py-3"
            >
              <p className="arabic mb-2 text-[0.72rem] font-black text-safarii-gold/80">قنوات الوصول الأولى</p>
              <div className="grid gap-2">
                {channels.map((channel, index) => (
                  <ChannelCard key={channel.title} channel={channel} index={index} {...focusHandlers(`channel-${index}`)} />
                ))}
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default MarketGtm
