import { BarChart3, Building2, Users2 } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('market')

const ICONS = {
  BarChart3,
  Building2,
  Users2,
}

function Market() {
  return (
    <div className="deck-slide">
      <div className="deck-grid">
        <div className="flex items-end justify-between gap-5 xl:gap-8">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <GlassCard className="hidden max-w-[19rem] px-4 py-4 lg:block xl:max-w-sm xl:px-5 xl:py-5" subtle>
            <p className="text-sm font-semibold text-safarii-gold">{page.quickRead.title}</p>
            <p className="mt-3 text-[0.95rem] leading-7 text-safarii-ivory xl:text-[1.05rem] xl:leading-8">{page.quickRead.text}</p>
          </GlassCard>
        </div>

        <div className="grid flex-1 grid-cols-3 gap-3 xl:gap-4">
          {page.blocks.map((block) => {
            const Icon = ICONS[block.icon]

            return (
              <GlassCard className="p-4 xl:p-5" key={block.title}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-safarii-mint/12 text-safarii-mint">
                  <Icon size={24} strokeWidth={1.8} />
                </div>
                <h2 className="text-[1.05rem] font-semibold text-safarii-ivory xl:text-[1.18rem]">{block.title}</h2>
                <p className="mt-3 text-[0.95rem] leading-7 text-safarii-smoke xl:text-[1rem] xl:leading-8">{block.text}</p>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Market
