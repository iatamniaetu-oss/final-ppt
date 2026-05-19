import { CheckCircle2, Layers3, Settings2, Users2 } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('production-plan')

const ICONS = {
  Layers3,
  Settings2,
  Users2,
}

function ProductionPlan() {
  return (
    <div className="deck-slide">
      <div className="deck-grid grid-cols-[0.92fr_1.08fr] items-center">
        <div className="flex h-full flex-col gap-4">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />

          <div className="grid grid-cols-1 gap-3">
            {page.organization.map((item) => {
              const Icon = ICONS[item.icon]

              return (
                <GlassCard className="p-4 xl:p-5" key={item.title} subtle>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-safarii-gold/10 text-safarii-gold">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>
                    <h2 className="text-[1rem] font-semibold text-safarii-ivory xl:text-[1.1rem]">{item.title}</h2>
                  </div>
                  <p className="mt-3 text-[0.95rem] leading-7 text-safarii-smoke xl:text-[1rem] xl:leading-8">{item.text}</p>
                </GlassCard>
              )
            })}
          </div>
        </div>

        <GlassCard className="p-4 xl:p-6">
          <p className="mb-4 text-sm font-semibold text-safarii-mint">{page.phasesTitle}</p>
          <div className="space-y-3 xl:space-y-4">
            {page.phases.map((phase, index) => (
              <div className="grid grid-cols-[52px_1fr] items-center gap-3 xl:grid-cols-[66px_1fr] xl:gap-4" key={phase}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-2 py-3 text-center font-mono text-sm text-safarii-gold xl:text-base">
                  M{index + 1}
                </div>
                <div className="flex items-center gap-3 rounded-[1.2rem] border border-white/10 bg-white/[0.04] p-4">
                  <CheckCircle2 className="text-safarii-mint" size={20} strokeWidth={1.8} />
                  <p className="text-[0.98rem] font-semibold text-safarii-ivory xl:text-[1.08rem]">{phase}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

export default ProductionPlan
