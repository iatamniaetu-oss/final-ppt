import { BarChart3, Building2, Users2 } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('market')

const ICONS = { BarChart3, Building2, Users2 }

/* Simple animated bar visual — CSS only, no lib */
function MarketBar({ label, value, color = 'mint' }) {
  const colorClass = color === 'gold' ? 'from-safarii-gold to-safarii-gold/40' : 'from-safarii-mint to-safarii-mint/40'

  return (
    <div className="flex items-center gap-3" dir="rtl">
      <p className="arabic w-28 shrink-0 text-right text-[0.8rem] text-safarii-smoke xl:text-[0.86rem]">{label}</p>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className={`h-full rounded-full bg-gradient-to-l ${colorClass} transition-all duration-700`}
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="w-8 text-left text-[0.78rem] font-medium text-safarii-ivory" dir="ltr">
        {value}%
      </p>
    </div>
  )
}

function Market() {
  return (
    <div className="deck-slide">
      <div className="deck-grid grid-cols-[1fr_0.55fr] gap-0" dir="rtl">
        {/* ── LEFT: Title + 3 blocks ── */}
        <div className="flex flex-col gap-0 border-l border-white/[0.06]">
          {/* Header */}
          <div className="px-8 pb-5 pt-8 xl:px-12 xl:pb-6 xl:pt-10">
            <SectionTitle
              eyebrow={page.sectionTitle.eyebrow}
              kicker={page.sectionTitle.kicker}
              size="md"
              title={page.sectionTitle.title}
            />
          </div>

          {/* 3 market blocks */}
          <div className="grid flex-1 grid-cols-3 gap-0">
            {page.blocks.map((block, i) => {
              const Icon = ICONS[block.icon]
              const isLast = i === page.blocks.length - 1

              return (
                <div
                  className={[
                    'flex flex-col gap-4 px-5 py-6 xl:px-7 xl:py-8',
                    !isLast ? 'border-l border-white/[0.06]' : '',
                    i === 0 ? 'border-t border-white/[0.06]' : 'border-t border-white/[0.06]',
                  ].join(' ')}
                  key={block.title}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-safarii-mint/[0.08] text-safarii-mint">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <h2 className="arabic text-[0.98rem] font-semibold text-safarii-ivory xl:text-[1.08rem]">
                    {block.title}
                  </h2>
                  <p className="arabic text-[0.86rem] leading-[1.78] text-safarii-smoke xl:text-[0.94rem]">
                    {block.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── RIGHT: Quick read + bar chart visual ── */}
        <div className="flex flex-col gap-5 p-7 xl:p-9">
          <GlassCard className="p-5 xl:p-6" variant="subtle">
            <p className="arabic text-[0.78rem] font-semibold text-safarii-gold/80">{page.quickRead.title}</p>
            <p className="arabic mt-3 text-[0.88rem] leading-[1.8] text-safarii-ivory xl:text-[0.96rem]">
              {page.quickRead.text}
            </p>
          </GlassCard>

          {/* Simple bar visual */}
          <GlassCard className="flex-1 p-5 xl:p-6" variant="subtle">
            <p className="section-label mb-4 text-right">{page.barChartLabel}</p>
            <div className="space-y-3">
              {page.barItems.map((b) => (
                <MarketBar color={b.color} key={b.label} label={b.label} value={b.value} />
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}

export default Market
