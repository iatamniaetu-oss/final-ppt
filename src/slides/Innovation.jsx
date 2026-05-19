import { BrainCircuit, Languages, Link2, ShieldCheck } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('innovation')

const ICONS = {
  BrainCircuit,
  Languages,
  Link2,
  ShieldCheck,
}

function Innovation() {
  return (
    <div className="deck-slide">
      <div className="deck-grid grid-cols-[0.84fr_1.16fr] items-center">
        <div className="flex h-full flex-col justify-between gap-4">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />

          <GlassCard className="p-4 xl:p-5" subtle>
            <p className="text-sm font-semibold text-safarii-gold">{page.summary.title}</p>
            <p className="mt-3 text-[1rem] leading-7 text-safarii-ivory xl:text-[1.1rem] xl:leading-8">{page.summary.text}</p>
          </GlassCard>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:gap-4">
          {page.pillars.map((item) => {
            const Icon = ICONS[item.icon]

            return (
              <GlassCard className="p-4 xl:p-5" key={item.title}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-safarii-mint/12 text-safarii-mint">
                  <Icon size={24} strokeWidth={1.8} />
                </div>
                <h2 className="text-[1.05rem] font-semibold text-safarii-ivory xl:text-[1.2rem]">{item.title}</h2>
                <p className="mt-3 text-[0.95rem] leading-7 text-safarii-smoke xl:text-[1rem] xl:leading-8">{item.text}</p>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Innovation
