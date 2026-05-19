import Cover from '../slides/Cover'
import Problem from '../slides/Problem'
import Innovation from '../slides/Innovation'
import Market from '../slides/Market'
import ProductionPlan from '../slides/ProductionPlan'
import Finance from '../slides/Finance'
import BusinessModelCanvas from '../slides/BusinessModelCanvas'
import Prototype from '../slides/Prototype'
import Certificates from '../slides/Certificates'
import Solution from '../slides/Solution'
import Closing from '../slides/Closing'
import slideMeta from './content-slides.json'

function getSlideMeta(id) {
  const meta = slideMeta[id]
  if (!meta) {
    throw new Error(`Missing slide meta for id: ${id}`)
  }
  return meta
}

export const slides = [
  {
    id: 'cover',
    ...getSlideMeta('cover'),
    component: Cover,
  },
  {
    id: 'problem-solution',
    ...getSlideMeta('problem-solution'),
    component: Problem,
  },
  {
    id: 'innovation',
    ...getSlideMeta('innovation'),
    component: Innovation,
  },
  {
    id: 'market',
    ...getSlideMeta('market'),
    component: Market,
  },
  {
    id: 'production-plan',
    ...getSlideMeta('production-plan'),
    component: ProductionPlan,
  },
  {
    id: 'finance',
    ...getSlideMeta('finance'),
    component: Finance,
  },
  {
    id: 'business-model-canvas',
    ...getSlideMeta('business-model-canvas'),
    component: BusinessModelCanvas,
  },
  {
    id: 'prototype',
    ...getSlideMeta('prototype'),
    component: Prototype,
  },
  {
    id: 'certificates',
    ...getSlideMeta('certificates'),
    component: Certificates,
  },
  {
    id: 'solution',
    ...getSlideMeta('solution'),
    component: Solution,
  },
  {
    id: 'closing',
    ...getSlideMeta('closing'),
    component: Closing,
  },
]
