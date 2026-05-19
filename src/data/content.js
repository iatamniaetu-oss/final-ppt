import ui from './content-ui.json'
import cover from './content-cover.json'
import problemSolution from './content-problem-solution.json'
import innovation from './content-innovation.json'
import market from './content-market.json'
import productionPlan from './content-production-plan.json'
import finance from './content-finance.json'
import businessModelCanvas from './content-business-model-canvas.json'
import prototype from './content-prototype.json'
import certificates from './content-certificates.json'
import solution from './content-solution.json'
import closing from './content-closing.json'

export const content = {
  ui,
  pages: {
    cover,
    'problem-solution': problemSolution,
    innovation,
    market,
    'production-plan': productionPlan,
    finance,
    'business-model-canvas': businessModelCanvas,
    prototype,
    certificates,
    solution,
    closing,
  },
}

export function getPageContent(pageId) {
  const page = content.pages[pageId]
  if (!page) {
    throw new Error(`Missing content for page: ${pageId}`)
  }
  return page
}
