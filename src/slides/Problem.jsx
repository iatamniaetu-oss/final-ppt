import { AlertTriangle, CheckCircle2, Clock3, Search, ShieldCheck } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('problem-solution')

const ICONS = {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Search,
  ShieldCheck,
}

function Problem() {
  return (
    <div className="deck-slide">
      <div className="deck-grid grid-cols-[0.78fr_1.22fr] items-center">
        <div className="flex h-full flex-col justify-between gap-4">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />

          <GlassCard className="p-4 xl:p-5" subtle>
            <p className="text-sm font-semibold text-safarii-gold">{page.coreMessage.title}</p>
            <p className="mt-3 text-[1.02rem] leading-7 text-safarii-ivory xl:text-[1.14rem] xl:leading-8">{page.coreMessage.text}</p>
          </GlassCard>
        </div>

        <div className="grid h-full grid-cols-2 gap-3 xl:gap-4">
          <GlassCard className="p-4 xl:p-5">
            <p className="mb-4 text-sm font-semibold text-safarii-gold">{page.columns.problemTitle}</p>
            <div className="space-y-3">
              {page.problems.map((item) => {
                const Icon = ICONS[item.icon]

                return (
                  <div className="rounded-[1.2rem] border border-white/10 bg-white/[0.04] p-4" key={item.title}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-safarii-gold/10 text-safarii-gold">
                        <Icon size={20} strokeWidth={1.8} />
                      </div>
                      <h2 className="text-[1rem] font-semibold text-safarii-ivory xl:text-[1.1rem]">{item.title}</h2>
                    </div>
                    <p className="mt-3 text-[0.95rem] leading-7 text-safarii-smoke xl:text-[1rem] xl:leading-8">{item.text}</p>
                  </div>
                )
              })}
            </div>
          </GlassCard>

          <GlassCard className="p-4 xl:p-5">
            <p className="mb-4 text-sm font-semibold text-safarii-mint">{page.columns.solutionTitle}</p>
            <div className="space-y-3">
              {page.solutions.map((item) => {
                const Icon = ICONS[item.icon]

                return (
                  <div className="rounded-[1.2rem] border border-safarii-mint/15 bg-safarii-mint/[0.06] p-4" key={item.title}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-safarii-mint/12 text-safarii-mint">
                        <Icon size={20} strokeWidth={1.8} />
                      </div>
                      <h2 className="text-[1rem] font-semibold text-safarii-ivory xl:text-[1.1rem]">{item.title}</h2>
                    </div>
                    <p className="mt-3 text-[0.95rem] leading-7 text-safarii-smoke xl:text-[1rem] xl:leading-8">{item.text}</p>
                  </div>
                )
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}

export default Problem
