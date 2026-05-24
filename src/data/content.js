import ui from './content-ui.json'
import cover from './content-cover.json'
import problemSolution from './content-problem-solution.json'
import innovation from './content-innovation.json'
import swot from './content-swot.json'
import marketGtm from './content-market-gtm.json'
import productionPlan from './content-production-plan.json'
import finance from './content-finance.json'
import businessModelCanvas from './content-business-model-canvas.json'
import prototype from './content-prototype.json'
import certificates from './content-certificates.json'

export const content = {
  ui,
  pages: {
    cover,
    'problem-solution': problemSolution,
    innovation,
    swot,
    'market-gtm': marketGtm,
    'production-plan': productionPlan,
    finance,
    'business-model-canvas': businessModelCanvas,
    prototype,
    certificates,
  },
}

export function getPageContent(pageId) {
  const page = content.pages[pageId]
  if (!page) {
    throw new Error(`Missing content for page: ${pageId}`)
  }
  return page
}
