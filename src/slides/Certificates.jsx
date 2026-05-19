import certificate1 from '../assets/certificates/certificate-1.svg'
import certificate2 from '../assets/certificates/certificate-2.svg'
import certificate3 from '../assets/certificates/certificate-3.svg'
import certificate4 from '../assets/certificates/certificate-4.svg'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('certificates')

const certificateSources = [certificate1, certificate2, certificate3, certificate4]
const certificates = certificateSources.map((src, index) => ({
  src,
  ...page.items[index],
}))

function Certificates() {
  return (
    <div className="deck-slide">
      <div className="deck-grid">
        <div className="flex items-end justify-between gap-5 xl:gap-8">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />
          <GlassCard className="hidden max-w-[19rem] px-4 py-4 lg:block xl:max-w-sm xl:px-5 xl:py-5" subtle>
            <p className="text-sm font-semibold text-safarii-gold">{page.noteCard.title}</p>
            <p className="mt-3 text-[0.95rem] leading-7 text-safarii-ivory xl:text-[1.05rem] xl:leading-8">{page.noteCard.text}</p>
          </GlassCard>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-4">
          {certificates.map((item) => (
            <GlassCard className="p-3 xl:p-4" key={item.title}>
              <div className="asset-plate p-2">
                <img alt={item.alt} className="h-40 w-full rounded-[1rem] object-cover xl:h-48" src={item.src} />
              </div>
              <h2 className="mt-4 text-[0.98rem] font-semibold text-safarii-ivory xl:text-[1.06rem]">{item.title}</h2>
              <p className="mt-2 text-[0.84rem] leading-6 text-safarii-smoke xl:text-[0.92rem] xl:leading-7">{item.caption}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Certificates
