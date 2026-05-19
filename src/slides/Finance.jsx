import MetricCard from '../components/MetricCard'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('finance')

function Finance() {
  return (
    <div className="deck-slide">
      <div className="deck-grid">
        <div className="flex items-end justify-between gap-5 xl:gap-8">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <GlassCard className="hidden max-w-[19rem] px-4 py-4 lg:block xl:max-w-sm xl:px-5 xl:py-5" subtle>
            <p className="text-sm font-semibold text-safarii-gold">{page.logicCard.title}</p>
            <p className="mt-3 text-[0.95rem] leading-7 text-safarii-ivory xl:text-[1.05rem] xl:leading-8">{page.logicCard.text}</p>
          </GlassCard>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-4">
          {page.metrics.map((metric) => (
            <MetricCard key={metric.label} label={metric.label} note={metric.note} value={metric.value} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Finance
