import { CalendarCheck, Route, Sparkles } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('solution')

const ICONS = {
  CalendarCheck,
  Route,
  Sparkles,
}

function Solution() {
  return (
    <div className="deck-slide">
      <div className="deck-grid">
        <div className="flex items-end justify-between gap-5 xl:gap-8">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <GlassCard className="hidden min-w-[16rem] px-4 py-4 xl:min-w-[18rem] xl:px-6 xl:py-5 lg:block" subtle>
            <p className="text-sm font-semibold text-safarii-mint">{page.mechanismCard.title}</p>
            <p className="mt-3 text-lg leading-8 text-safarii-ivory">{page.mechanismCard.text}</p>
          </GlassCard>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-3 xl:gap-5">
          {page.steps.map((step, index) => {
            const Icon = ICONS[step.icon]

            return (
              <GlassCard className="flex flex-col justify-between p-4 lg:p-5 xl:p-7" key={step.title}>
                <div className="mb-6 flex items-center justify-between xl:mb-12">
                  <Icon className="text-safarii-mint" size={32} strokeWidth={1.7} />
                  <span className="font-mono text-sm text-safarii-gold">0{index + 1}</span>
                </div>
                <div>
                  <h2 className="text-[1.2rem] font-semibold text-safarii-ivory lg:text-[1.35rem] xl:text-[1.8rem]">{step.title}</h2>
                  <p className="mt-3 text-[0.96rem] leading-7 text-safarii-smoke lg:text-[1rem] lg:leading-8 xl:mt-4 xl:text-xl xl:leading-9">{step.text}</p>
                </div>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Solution
