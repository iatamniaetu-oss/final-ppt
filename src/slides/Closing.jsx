import { ArrowUpLeft, Check } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('closing')

function Closing() {
  return (
    <div className="deck-slide">
      <div className="deck-grid place-items-center text-center">
        <SectionTitle
          align={page.sectionTitle.align}
          eyebrow={page.sectionTitle.eyebrow}
          kicker={page.sectionTitle.kicker}
          title={page.sectionTitle.title}
        />
        <GlassCard className="mt-2 flex items-center gap-5 px-10 py-6">
          <Check className="text-safarii-mint" size={28} strokeWidth={1.8} />
          <p className="text-[1.8rem] font-semibold text-safarii-ivory">{page.thanksText}</p>
          <ArrowUpLeft className="text-safarii-gold" size={28} strokeWidth={1.8} />
        </GlassCard>
      </div>
    </div>
  )
}

export default Closing
