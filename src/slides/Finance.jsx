import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const investmentCosts = [
  ['معدات مكتب', '80,000'],
  ['حواسيب', '350,000'],
  ['شراء نطاق واستضافة الخوادم السحابية', '25,000'],
  ['التراخيص والبرمجيات', '20,000'],
  ['مصاريف إدارية لإطلاق المشروع', '70,000'],
  ['تصميم العلامة التجارية', '80,000'],
  ['قاعدة البيانات والتكامل بين الأنظمة', '350,000'],
  ['تكوين العملاء الجدد / مواد الإشهار', '120,000'],
  ['التطبيق / المنصة الإلكترونية (تكاليف التطوير)', '1,000,000'],
  ['مصاريف التأسيس', '100,000'],
  ['رأس المال العامل (1 - 3 أشهر)', '600,000'],
]

const operatingCosts = [
  ['أجور اليد العاملة', '3,600,000'],
  ['الإيجار / مكان العمل', '360,000'],
  ['تكاليف استضافة وصيانة التطبيق', '145,800'],
  ['إعلانات وتسويق رقمي', '600,000'],
  ['مستحقات النشر والخرائط والتتبع', '162,000'],
  ['تكاليف الهاتف / الإنترنت', '120,000'],
  ['الإشهار والتوزيع', '120,000'],
  ['تكوين المستخدمين', '240,000'],
  ['الإهلاكات', '150,000'],
  ['لوازم مكتبية', '60,000'],
  ['مصاريف إدارية مختلفة', '120,000'],
]

const revenueStreams = [
  ['اشتراكات الشركات', 'دخل متكرر شهري / سنوي'],
  ['عمولات الحجز', 'نسبة بسيطة على كل عملية'],
  ['التكوين والمرافقة', 'خدمة مدفوعة عند الانطلاق'],
  ['تحليلات متقدمة', 'تقارير وميزات مستقبلية'],
]

const totals = {
  investment: '2,795,000',
  operating: '5,677,800',
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
})

function CostCell({ children, muted = false }) {
  return (
    <td className={['border border-safarii-mint/14 px-3 py-1.5 text-center', muted ? 'bg-white/[0.075]' : 'bg-white/[0.035]'].join(' ')}>
      {children}
    </td>
  )
}

function Finance() {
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
    const focused = focusKey === key
    const dimmed = focusKey !== null && !focused
    const locked = lockedKey === key

    return {
      animate: {
        scale: locked ? 1.035 : focused ? 1.025 : dimmed ? 0.992 : 1,
        opacity: dimmed ? 0.38 : 1,
        filter: dimmed ? 'blur(1.5px)' : 'blur(0px)',
        zIndex: focused || locked ? 18 : 1,
      },
      transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
      onMouseEnter: () => {
        if (lockedKey === null) setHoveredKey(key)
      },
      onMouseLeave: () => {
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
      className="deck-slide overflow-hidden bg-[#07120d]"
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
            'radial-gradient(ellipse 45% 46% at 80% 18%, rgba(59,130,246,0.10), transparent 70%),' +
            'radial-gradient(ellipse 42% 55% at 15% 85%, rgba(120,245,189,0.08), transparent 72%)',
        }}
      />
      <div className="soft-grid pointer-events-none absolute inset-0 opacity-[0.08]" />
      {focusKey !== null ? (
        <div className="pointer-events-none absolute inset-0 bg-black/25 backdrop-blur-[1.5px]" />
      ) : null}

      <div className="relative z-10 flex h-full flex-col px-9 py-5 xl:px-12">
        <motion.header {...fadeUp()} className="mb-3 flex items-end justify-between gap-5">
          <div className="text-right">
            <span className="eyebrow-chip mb-2 inline-block">07 · المالية</span>
            <h1 className="arabic text-[1.65rem] font-black leading-tight text-safarii-ivory">
              التكاليف والإيرادات
            </h1>
            <p className="arabic mt-1 text-[0.82rem] font-semibold text-safarii-smoke/70">
              تقدير تكاليف إطلاق وتشغيل SAFARII مع توضيح مصادر الإيراد الأساسية.
            </p>
          </div>
          <div className="rounded-2xl border border-safarii-mint/22 bg-safarii-mint/[0.075] px-4 py-2.5 text-right shadow-[0_18px_48px_rgba(0,0,0,0.18)]">
            <p className="arabic text-[0.74rem] font-bold text-safarii-mint/78">إجمالي التكاليف التقديرية</p>
            <p className="mt-1 font-mono text-[1.05rem] font-black text-safarii-ivory" dir="ltr">8,472,800 دج</p>
          </div>
        </motion.header>

        <motion.section
          {...fadeUp(0.08)}
          className="min-h-0 flex-1 overflow-hidden rounded-2xl border border-safarii-mint/14 bg-[#081a13]/95 p-3 shadow-[0_28px_90px_rgba(0,0,0,0.38)]"
        >
          <div className="mb-2 flex items-start justify-between gap-5 text-safarii-ivory">
            <div>
              <h2 className="arabic text-[1.05rem] font-black text-safarii-mint">1. التكاليف والأعباء:</h2>
              <p className="arabic mt-1 text-[0.76rem] font-semibold text-safarii-smoke/74">
                تقدير تكاليف وأعباء المشروع مقسمة إلى تكاليف استثمارية أولية وتكاليف تشغيلية سنوية.
              </p>
            </div>
            <div className="rounded-xl border border-safarii-mint/20 bg-safarii-mint/[0.07] px-3 py-2 text-center">
              <p className="arabic text-[0.68rem] font-black text-safarii-mint/82">العملة</p>
              <p className="font-mono text-[0.82rem] font-black text-safarii-ivory">DZD / دج</p>
            </div>
          </div>

          <table className="w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-xl text-[0.68rem] leading-tight text-safarii-ivory">
            <colgroup>
              <col className="w-[31%]" />
              <col className="w-[15%]" />
              <col className="w-[31%]" />
              <col className="w-[15%]" />
            </colgroup>
            <thead>
              <tr className="bg-gradient-to-l from-[#1f7a5a] via-[#176044] to-[#255f8f] text-white">
                <th className="border border-safarii-mint/18 px-3 py-2.5 text-center font-black">التكاليف الاستثمارية</th>
                <th className="border border-safarii-mint/18 px-3 py-2.5 text-center font-black">المبلغ (دج)</th>
                <th className="border border-safarii-mint/18 px-3 py-2.5 text-center font-black">التكاليف التشغيلية السنوية</th>
                <th className="border border-safarii-mint/18 px-3 py-2.5 text-center font-black">المبلغ (دج)</th>
              </tr>
            </thead>
            <tbody>
              {investmentCosts.map(([investmentLabel, investmentAmount], index) => {
                const [operatingLabel, operatingAmount] = operatingCosts[index]
                const muted = index % 2 === 0
                return (
                  <motion.tr
                    key={investmentLabel}
                    className="relative cursor-pointer font-bold"
                    style={{ transformOrigin: 'center center' }}
                    {...focusHandlers(`cost-${index}`)}
                  >
                    <CostCell muted={muted}>{investmentLabel}</CostCell>
                    <CostCell muted={muted}>
                      <span className="font-mono font-black" dir="ltr">{investmentAmount}</span>
                    </CostCell>
                    <CostCell muted={muted}>{operatingLabel}</CostCell>
                    <CostCell muted={muted}>
                      <span className="font-mono font-black" dir="ltr">{operatingAmount}</span>
                    </CostCell>
                  </motion.tr>
                )
              })}
              <motion.tr
                className="relative cursor-pointer font-black"
                style={{ transformOrigin: 'center center' }}
                {...focusHandlers('cost-total')}
              >
                <td className="border border-safarii-mint/22 bg-safarii-mint/[0.14] px-3 py-2.5 text-center text-safarii-mint">المجموع</td>
                <td className="border border-safarii-mint/22 bg-safarii-mint/[0.14] px-3 py-2.5 text-center font-mono text-safarii-ivory" dir="ltr">{totals.investment}</td>
                <td className="border border-safarii-mint/22 bg-safarii-mint/[0.14] px-3 py-2.5 text-center text-safarii-mint">المجموع</td>
                <td className="border border-safarii-mint/22 bg-safarii-mint/[0.14] px-3 py-2.5 text-center font-mono text-safarii-ivory" dir="ltr">{totals.operating}</td>
              </motion.tr>
            </tbody>
          </table>

          <div className="mt-2 grid grid-cols-4 gap-2">
            {revenueStreams.map(([title, detail], index) => (
              <motion.article
                key={title}
                className="rounded-lg border border-safarii-gold/20 bg-safarii-gold/[0.07] px-2 py-1.5 text-center"
                initial={{ opacity: 0, y: 8 }}
                {...focusHandlers(`revenue-${index}`)}
                animate={{ opacity: 1, y: 0, ...focusHandlers(`revenue-${index}`).animate }}
                transition={{ duration: 0.35, delay: focusKey ? 0 : 0.2 + index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="arabic text-[0.68rem] font-black text-safarii-gold">{title}</p>
                <p className="arabic mt-0.5 text-[0.56rem] font-semibold leading-snug text-safarii-smoke/68">{detail}</p>
              </motion.article>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default Finance
