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

function BoardCell({ accent = 'mint', area, columns, icon: Icon, items, number, question, subtitle, title }) {
  const isGold = accent === 'gold'

  return (
    <section
      className={[
        'relative flex min-h-0 flex-col overflow-hidden p-2 xl:p-2.5',
        area === 'value'
          ? 'bg-[linear-gradient(180deg,rgba(216,179,92,0.06),rgba(120,245,189,0.02))]'
          : 'bg-transparent',
      ].join(' ')}
      dir="rtl"
      style={{ gridArea: area }}
    >
      {area === 'value' && (
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1.5px_rgba(216,179,92,0.35),inset_0_0_40px_rgba(216,179,92,0.05)]" />
      )}

      {/* Header: number + title + icon on same line */}
      <div className="mb-0.5 flex items-center justify-between gap-1">
        <p
          className={`text-[0.7rem] font-bold leading-tight xl:text-[0.76rem] ${isGold ? 'text-safarii-gold' : 'text-safarii-ivory'}`}
        >
          ({number}) {title}
        </p>
        <div
          className={[
            'flex h-5 w-5 shrink-0 items-center justify-center rounded border',
            isGold ? 'border-safarii-gold/30 text-safarii-gold' : 'border-safarii-mint/20 text-safarii-mint/80',
          ].join(' ')}
        >
          <Icon size={10} strokeWidth={1.8} />
        </div>
      </div>

      {/* Subtitle */}
      <p className="rtl-mix text-[0.5rem] leading-none text-safarii-smoke/60 xl:text-[0.54rem]" dir="ltr">
        {subtitle}
      </p>

      {/* Guiding Question */}
      <p className="mb-1 mt-1 text-[0.56rem] font-semibold text-safarii-gold/90 xl:text-[0.6rem]">{question}</p>

      {/* Items */}
      {columns ? (
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-x-3">
          {items.map((item) => (
            <p
              className="rtl-mix relative py-[0.5px] pr-2 text-[0.52rem] leading-[0.72rem] text-safarii-ivory/90 before:absolute before:right-0 before:text-safarii-smoke/50 before:content-['•'] xl:text-[0.56rem] xl:leading-[0.76rem]"
              key={item}
            >
              {item}
            </p>
          ))}
        </div>
      ) : (
        <ul className="min-h-0 flex-1 space-y-0 pr-2.5 text-[0.52rem] leading-[0.72rem] text-safarii-ivory/90 xl:text-[0.56rem] xl:leading-[0.76rem]">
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
  return (
    <div className="deck-slide !px-3 !py-2 xl:!px-4 xl:!py-2.5">
      <div className="relative z-10 flex h-full min-h-0 flex-col gap-1.5">
        {/* Compact Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-right">
            <span className="eyebrow-chip !px-2.5 !py-1 !text-[0.64rem]">
              {page.header.chipPrefix} <span className="mr-1.5 ltr-inline">{page.header.chipSuffix}</span>
            </span>
            <h1 className="text-[0.88rem] font-semibold text-safarii-ivory xl:text-[1rem]">{page.header.title}</h1>
          </div>
        </div>

        {/* BMC Grid */}
        <div className="min-h-0 flex-1 overflow-hidden rounded-[1.1rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.025),rgba(255,255,255,0.012))] shadow-[0_18px_52px_rgba(0,0,0,0.16)] backdrop-blur-xl xl:rounded-[1.3rem]">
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
              <BoardCell key={cell.area} {...cell} icon={ICONS[cell.icon]} />
            ))}

            {/* Grid lines overlay */}
            <div
              className="pointer-events-none absolute inset-0 grid h-full w-full overflow-hidden rounded-[1.1rem] xl:rounded-[1.3rem]"
              dir="ltr"
              style={{
                gridTemplateColumns: '1.1fr 1.05fr 1.3fr 1.05fr 1.15fr',
                gridTemplateRows: '1fr 1fr 0.62fr',
              }}
            >
              <div className="border-b border-r border-white/10" style={{ gridColumn: '1', gridRow: '1 / span 2' }} />
              <div className="border-b border-r border-white/10" style={{ gridColumn: '2', gridRow: '1' }} />
              <div
                className="border-b border-l border-r border-white/10 border-l-safarii-gold/20"
                style={{ gridColumn: '3', gridRow: '1 / span 2' }}
              />
              <div className="border-b border-r border-white/10" style={{ gridColumn: '4', gridRow: '1' }} />
              <div className="border-b border-white/10" style={{ gridColumn: '5', gridRow: '1 / span 2' }} />
              <div className="border-b border-r border-white/10" style={{ gridColumn: '2', gridRow: '2' }} />
              <div className="border-b border-r border-white/10" style={{ gridColumn: '4', gridRow: '2' }} />
              <div className="border-r border-white/10" style={{ gridColumn: '1 / span 3', gridRow: '3' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BusinessModelCanvas
