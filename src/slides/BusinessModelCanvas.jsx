import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  ActivitySquare,
  Cable,
  Coins,
  Gem,
  Handshake,
  Network,
  Settings,
  WalletCards,
  UsersRound,
} from 'lucide-react'

import { getPageContent } from '../data/content'

const page = getPageContent('business-model-canvas')

const ICONS = {
  ActivitySquare,
  Cable,
  Coins,
  Gem,
  Handshake,
  Network,
  Settings,
  WalletCards,
  UsersRound,
}

const boardCells = page.cells

const ACCENTS = {
  partners: {
    border: 'rgba(56,189,110,0.42)',
    glow: 'rgba(56,189,110,0.12)',
    soft: 'rgba(56,189,110,0.07)',
    text: '#54d98c',
    subtle: 'rgba(56,189,110,0.06)',
  },
  activities: {
    border: 'rgba(96,165,250,0.42)',
    glow: 'rgba(96,165,250,0.12)',
    soft: 'rgba(96,165,250,0.07)',
    text: '#67b3ff',
    subtle: 'rgba(96,165,250,0.06)',
  },
  resources: {
    border: 'rgba(167,139,250,0.42)',
    glow: 'rgba(167,139,250,0.12)',
    soft: 'rgba(167,139,250,0.07)',
    text: '#b49cff',
    subtle: 'rgba(167,139,250,0.06)',
  },
  value: {
    border: 'rgba(216,179,92,0.48)',
    glow: 'rgba(216,179,92,0.16)',
    soft: 'rgba(216,179,92,0.09)',
    text: '#e0bf68',
    subtle: 'rgba(216,179,92,0.08)',
  },
  relationships: {
    border: 'rgba(52,211,153,0.40)',
    glow: 'rgba(52,211,153,0.12)',
    soft: 'rgba(52,211,153,0.07)',
    text: '#5edaa8',
    subtle: 'rgba(52,211,153,0.06)',
  },
  channels: {
    border: 'rgba(244,114,182,0.40)',
    glow: 'rgba(244,114,182,0.12)',
    soft: 'rgba(244,114,182,0.07)',
    text: '#f07abf',
    subtle: 'rgba(244,114,182,0.06)',
  },
  segments: {
    border: 'rgba(56,189,248,0.42)',
    glow: 'rgba(56,189,248,0.12)',
    soft: 'rgba(56,189,248,0.07)',
    text: '#67cfff',
    subtle: 'rgba(56,189,248,0.06)',
  },
  cost: {
    border: 'rgba(251,146,60,0.42)',
    glow: 'rgba(251,146,60,0.12)',
    soft: 'rgba(251,146,60,0.07)',
    text: '#ffab66',
    subtle: 'rgba(251,146,60,0.06)',
  },
  revenue: {
    border: 'rgba(234,179,8,0.44)',
    glow: 'rgba(234,179,8,0.13)',
    soft: 'rgba(234,179,8,0.08)',
    text: '#f0c94f',
    subtle: 'rgba(234,179,8,0.06)',
  },
}

const AREA_ACCENTS = {
  partners: ACCENTS.partners,
  activities: ACCENTS.activities,
  resources: ACCENTS.resources,
  value: ACCENTS.value,
  relationships: ACCENTS.relationships,
  channels: ACCENTS.channels,
  segments: ACCENTS.segments,
  cost: ACCENTS.cost,
  revenue: ACCENTS.revenue,
}

function ZoomModal({ cell, onClose }) {
  if (!cell) return null

  const accent = AREA_ACCENTS[cell.area] ?? ACCENTS.value
  const Icon = ICONS[cell.icon]

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-5 xl:p-8"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      style={{ background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(16px)' }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-3xl overflow-hidden rounded-[1.8rem] border bg-[#04110b] shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
        exit={{ opacity: 0, scale: 0.94, y: 18 }}
        initial={{ opacity: 0, scale: 0.9, y: 28 }}
        style={{ borderColor: accent.border }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ background: `linear-gradient(90deg, ${accent.text}, transparent)` }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(circle at 50% 0%, ${accent.glow}, transparent 58%)` }}
        />

        <div className="relative flex items-start justify-between gap-4 border-b border-white/8 px-6 py-5 xl:px-8" dir="rtl">
          <div className="flex min-w-0 items-start gap-3">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
              style={{ borderColor: accent.border, background: accent.soft, color: accent.text }}
            >
              <Icon size={24} strokeWidth={1.6} />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.68rem] font-bold"
                  style={{ background: accent.soft, color: accent.text, border: `1px solid ${accent.border}` }}
                >
                  {cell.number}
                </span>
                <h2 className="arabic text-[0.98rem] font-black text-white xl:text-[1.12rem]">{cell.title}</h2>
              </div>
              <p className="mt-1 text-[0.78rem] font-semibold tracking-[0.16em] uppercase" style={{ color: accent.text }}>
                {cell.subtitle}
              </p>
            </div>
          </div>
          <button
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/8 bg-white/[0.04] text-white/66 transition hover:bg-white/[0.08] hover:text-white"
            onClick={onClose}
            type="button"
          >
            ✕
          </button>
        </div>

        <div className="relative px-6 py-6 xl:px-8 xl:py-7" dir="rtl">
          <div
            className="rounded-[1.35rem] border p-5 xl:p-6"
            style={{ borderColor: accent.border, background: accent.subtle }}
          >
            <p className="mb-3 text-[0.72rem] font-bold" style={{ color: accent.text }}>
              {cell.question}
            </p>

            <div className="space-y-2.5">
              {cell.items.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <span className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent.text }} />
                  <p className="arabic text-[0.88rem] leading-[1.7] text-white/78 xl:text-[0.94rem]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 pb-5 text-center xl:px-8 xl:pb-6">
          <p className="text-[0.7rem] font-medium text-white/24">اضغط خارج النافذة أو ESC للإغلاق</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

function BoardCell({ accent = 'mint', area, columns, icon: Icon, items, number, question, subtitle, title, onOpen }) {
  const accentStyle = AREA_ACCENTS[area] ?? ACCENTS.value
  const isGold = area === 'value' || area === 'revenue'

  return (
    <section
      className={[
        'group relative flex min-h-0 cursor-pointer flex-col overflow-hidden p-1.5 transition-all duration-200 hover:-translate-y-0.5 xl:p-2',
      ].join(' ')}
      dir="rtl"
      onClick={onOpen}
      role="button"
      tabIndex={0}
      style={{ gridArea: area }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen?.()
        }
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${accentStyle.soft}, rgba(0,0,0,0.01) 58%)`,
          boxShadow: `inset 0 0 0 1px ${accentStyle.border}, inset 0 0 18px ${accentStyle.glow}`,
        }}
      />

      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <div className="absolute inset-0 bg-white/[0.008]" />
        <div className="absolute left-3 top-3 rounded-full border border-white/6 bg-black/50 px-2 py-1 text-[0.58rem] font-bold tracking-[0.14em] text-white/70 backdrop-blur-md">
          اضغط للتكبير
        </div>
      </div>

      {/* Header: number + title + icon on same line */}
      <div className="relative z-10 mb-0.5 flex items-center justify-between gap-1">
        <p
          className={`text-[0.82rem] font-bold leading-tight xl:text-[0.88rem] ${isGold ? 'text-safarii-gold' : 'text-safarii-ivory'}`}
        >
          ({number}) {title}
        </p>
        <div
          className={[
            'flex h-5 w-5 shrink-0 items-center justify-center rounded border',
          ].join(' ')}
          style={{ borderColor: accentStyle.border, color: accentStyle.text, background: accentStyle.soft }}
        >
          <Icon size={10} strokeWidth={1.8} />
        </div>
      </div>

      {/* Subtitle */}
      <p className="rtl-mix relative z-10 text-[0.62rem] leading-none xl:text-[0.66rem]" dir="ltr" style={{ color: accentStyle.text, opacity: 0.8 }}>
        {subtitle}
      </p>

      {/* Guiding Question */}
      <p className="relative z-10 mb-1 mt-1 text-[0.66rem] font-semibold xl:text-[0.7rem]" style={{ color: accentStyle.text }}>
        {question}
      </p>

      {/* Items */}
      {columns ? (
        <div className="relative z-10 grid min-h-0 flex-1 grid-cols-2 gap-x-3">
          {items.map((item) => (
            <p
              className="rtl-mix relative py-[0.5px] pr-2 text-[0.62rem] leading-[0.86rem] text-safarii-ivory/92 before:absolute before:right-0 xl:text-[0.66rem] xl:leading-[0.92rem]"
              style={{ '--tw-content': '•' }}
              key={item}
            >
              {item}
            </p>
          ))}
        </div>
      ) : (
        <ul className="relative z-10 min-h-0 flex-1 space-y-0 pr-2.5 text-[0.62rem] leading-[0.86rem] text-safarii-ivory/92 xl:text-[0.66rem] xl:leading-[0.92rem]">
          {items.map((item) => (
            <li className="list-disc marker:text-safarii-smoke/50" key={item}>
              <span className="rtl-mix">{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function BusinessModelCanvas() {
  const [activeCell, setActiveCell] = useState(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveCell(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div
      className="deck-slide business-model-canvas !px-3 !py-2 xl:!px-4 xl:!py-2.5"
      style={{
        background:
          'radial-gradient(circle at 18% 14%, rgba(56,189,110,0.08) 0%, transparent 28%), radial-gradient(circle at 78% 12%, rgba(216,179,92,0.06) 0%, transparent 22%), linear-gradient(180deg, #03120a 0%, #020905 100%)',
      }}
    >
      <AnimatePresence>{activeCell ? <ZoomModal cell={activeCell} onClose={() => setActiveCell(null)} /> : null}</AnimatePresence>

      <div className="relative z-10 flex h-full min-h-0 flex-col gap-1.5">
        {/* Compact Header */}
        <div className="ml-auto w-fit text-right">
          <div className="flex flex-col items-end gap-1.5 text-right" dir="rtl">
            <span className="eyebrow-chip !px-2.5 !py-1 !text-[0.74rem] shadow-[0_0_0_1px_rgba(120,245,189,0.08)]">
              {page.header.chipPrefix} <span className="mr-1.5 ltr-inline">{page.header.chipSuffix}</span>
            </span>
            <h1 className="arabic text-[1.1rem] font-semibold text-safarii-ivory xl:text-[1.22rem]">{page.header.title}</h1>
          </div>
        </div>

        {/* BMC Grid */}
        <div className="min-h-0 flex-1 overflow-hidden rounded-[1.1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.012),rgba(255,255,255,0.005))] shadow-[0_18px_52px_rgba(0,0,0,0.22)] backdrop-blur-xl xl:rounded-[1.3rem]">
          <div
            className="relative grid h-full min-h-0 overflow-hidden rounded-[1.1rem] xl:rounded-[1.3rem]"
            dir="ltr"
            style={{
              gridTemplateColumns: '1.1fr 1.05fr 1.3fr 1.05fr 1.15fr',
              gridTemplateRows: '1fr 1fr 0.62fr',
              gridTemplateAreas: `
                "partners activities value relationships segments"
                "partners resources  value channels      segments"
                "cost     cost       cost  revenue       revenue"
              `,
            }}
          >
            {boardCells.map((cell) => (
              <BoardCell key={cell.area} {...cell} icon={ICONS[cell.icon]} onOpen={() => setActiveCell(cell)} />
            ))}

            {/* Grid lines overlay */}
            <div
              className="pointer-events-none absolute inset-0 grid h-full w-full overflow-hidden rounded-[1.1rem] opacity-88 xl:rounded-[1.3rem]"
              dir="ltr"
              style={{
                gridTemplateColumns: '1.1fr 1.05fr 1.3fr 1.05fr 1.15fr',
                gridTemplateRows: '1fr 1fr 0.62fr',
              }}
            >
              <div className="border-b border-r border-white/8" style={{ gridColumn: '1', gridRow: '1 / span 2' }} />
              <div className="border-b border-r border-white/8" style={{ gridColumn: '2', gridRow: '1' }} />
              <div
                className="border-b border-l border-r border-white/8 border-l-safarii-gold/18"
                style={{ gridColumn: '3', gridRow: '1 / span 2' }}
              />
              <div className="border-b border-r border-white/8" style={{ gridColumn: '4', gridRow: '1' }} />
              <div className="border-b border-white/8" style={{ gridColumn: '5', gridRow: '1 / span 2' }} />
              <div className="border-b border-r border-white/8" style={{ gridColumn: '2', gridRow: '2' }} />
              <div className="border-b border-r border-white/8" style={{ gridColumn: '4', gridRow: '2' }} />
              <div className="border-r border-white/8" style={{ gridColumn: '1 / span 3', gridRow: '3' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BusinessModelCanvas
