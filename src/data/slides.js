import Cover from '../slides/Cover'
import Problem from '../slides/Problem'
import Innovation from '../slides/Innovation'
import Swot from '../slides/Swot'
import MarketGtm from '../slides/MarketGtm'
import ProductionPlan from '../slides/ProductionPlan'
import Finance from '../slides/Finance'
import BusinessModelCanvas from '../slides/BusinessModelCanvas'
import Certificates from '../slides/Certificates'
import slideMeta from './content-slides.json'

function getSlideMeta(id) {
  const meta = slideMeta[id]
  if (!meta) {
    throw new Error(`Missing slide meta for id: ${id}`)
  }
  return meta
}

export const slides = [
  { id: 'cover',                 ...getSlideMeta('cover'),                 component: Cover },
  { id: 'problem-solution',      ...getSlideMeta('problem-solution'),      component: Problem },
  { id: 'innovation',            ...getSlideMeta('innovation'),            component: Innovation },
  { id: 'swot',                  ...getSlideMeta('swot'),                  component: Swot },
  { id: 'market-gtm',            ...getSlideMeta('market-gtm'),            component: MarketGtm },
  { id: 'production-plan',       ...getSlideMeta('production-plan'),       component: ProductionPlan },
  { id: 'finance',               ...getSlideMeta('finance'),               component: Finance },
  { id: 'business-model-canvas', ...getSlideMeta('business-model-canvas'), component: BusinessModelCanvas },
  { id: 'certificates',          ...getSlideMeta('certificates'),          component: Certificates },
]
