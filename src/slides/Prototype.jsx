import { AnimatePresence, motion } from 'framer-motion'
import {
  BusFront,
  CheckCircle2,
  CreditCard,
  LayoutDashboard,
  MapPinned,
  Phone,
  QrCode,
  Ticket,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import prototypeShotA from '../assets/prototype/prototype-shot-a.svg'
import prototypeShotB from '../assets/prototype/prototype-shot-b.svg'
import { getPageContent } from '../data/content'

const page = getPageContent('prototype')
const destinations = page.destinations

const baseMetrics = { bookings: 128, passengers: 312, revenue: 980 }
const bookedMetrics = { bookings: 129, passengers: 314, revenue: 1022 }

/* ── Animated number ──────────────────────────────────────────────── */
function AnimatedNumber({ suffix = '', value }) {
  const [displayValue, setDisplayValue] = useState(value)
  const prevRef = useRef(value)

  useEffect(() => {
    let id
    let start
    const from = prevRef.current
    const delta = value - from
    const dur = 700

    const tick = (ts) => {
      if (start === undefined) start = ts
      const p = Math.min((ts - start) / dur, 1)
      setDisplayValue(Math.round(from + delta * p))
      if (p < 1) { id = requestAnimationFrame(tick) } else { prevRef.current = value }
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [value])

  return <span>{displayValue}{suffix}</span>
}

/* ── Device frame for screenshots ────────────────────────────────── */
function PhoneFrame({ alt, label, src }) {
  return (
    <div className="flex flex-col items-center gap-3">
      {/* Frame */}
      <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.15] bg-[#050f09] shadow-keynote ring-1 ring-white/[0.06]" style={{ width: '100%', aspectRatio: '9 / 16' }}>
        {/* Status bar */}
        <div className="absolute inset-x-0 top-0 flex h-7 items-center justify-between bg-black/40 px-4 backdrop-blur-sm">
          <div className="h-1 w-8 rounded-full bg-white/20" />
          <div className="h-2.5 w-8 rounded-full bg-safarii-mint/20" />
        </div>
        {/* Screenshot */}
        <img
          alt={alt}
          className="h-full w-full object-cover"
          src={src}
        />
        {/* Bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      {/* Label */}
      <p className="arabic text-center text-[0.86rem] text-safarii-smoke xl:text-[0.92rem]">{label}</p>
    </div>
  )
}

/* ── Main slide ───────────────────────────────────────────────────── */
function Prototype() {
  const [selectedDestinationId, setSelectedDestinationId] = useState(destinations[1].id)
  const [selectedTripId, setSelectedTripId] = useState(destinations[1].trips[0].id)
  const [bookingPhase, setBookingPhase] = useState('selection')

  const selectedDestination = useMemo(
    () => destinations.find((d) => d.id === selectedDestinationId) ?? destinations[0],
    [selectedDestinationId],
  )
  const selectedTrip = useMemo(
    () => selectedDestination.trips.find((t) => t.id === selectedTripId) ?? selectedDestination.trips[0],
    [selectedDestination, selectedTripId],
  )

  const confirmed = bookingPhase === 'confirmed' || bookingPhase === 'ticket' || bookingPhase === 'dashboard'
  const ticketVisible = bookingPhase === 'ticket' || bookingPhase === 'dashboard'
  const dashboardReady = bookingPhase === 'dashboard'
  const currentStep = dashboardReady ? 5 : ticketVisible ? 4 : confirmed ? 3 : selectedTripId ? 2 : 1
  const metrics = dashboardReady ? bookedMetrics : baseMetrics

  useEffect(() => {
    if (bookingPhase !== 'confirmed') return undefined
    const t1 = setTimeout(() => setBookingPhase('ticket'), 450)
    const t2 = setTimeout(() => setBookingPhase('dashboard'), 1050)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [bookingPhase])

  const handleDestinationSelect = (id) => {
    const next = destinations.find((d) => d.id === id) ?? destinations[0]
    setSelectedDestinationId(next.id)
    setSelectedTripId(next.trips[0].id)
    setBookingPhase('selection')
  }
  const handleTripSelect = (id) => { setSelectedTripId(id); setBookingPhase('selection') }
  const handleConfirmBooking = () => setBookingPhase('confirmed')

  return (
    <div className="deck-slide prototype-slide">
      <div className="deck-grid gap-0" dir="rtl" style={{ gridTemplateColumns: '0.56fr 0.52fr 1.06fr' }}>

        {/* ── COL 1: Section info + passenger app ── */}
        <div className="flex flex-col gap-2.5 border-l border-white/[0.06] p-3.5 xl:p-4">
          {/* Section header */}
          <div>
            <p className="eyebrow-chip mb-2">{page.sectionTitle.eyebrow}</p>
            <h1 className="arabic text-[1.05rem] font-semibold leading-[1.4] text-safarii-ivory xl:text-[1.18rem]">
              {page.sectionTitle.title}
            </h1>
            <p className="arabic mt-1.5 text-[0.84rem] leading-[1.6] text-safarii-smoke xl:text-[0.9rem]">
              {page.simulationValue.text}
            </p>
          </div>

          {/* Passenger app */}
          <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03]">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2.5">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-safarii-mint/10 text-safarii-mint">
                  <Phone size={14} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="arabic text-[0.88rem] font-semibold text-safarii-ivory">{page.passengerApp.title}</p>
                  <p className="text-[0.72rem] text-safarii-smoke">{page.passengerApp.subtitle}</p>
                </div>
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[0.72rem] text-safarii-smoke" dir="ltr">
                {page.passengerApp.stepTemplate.replace('{step}', String(currentStep))}
              </div>
            </div>

            <div className="flex flex-1 flex-col overflow-auto p-3 gap-2">
              {destinations.map((dest) => {
                const isActive = dest.id === selectedDestinationId
                return (
                  <button
                    className={['w-full rounded-xl border p-2.5 text-right transition duration-200', isActive ? 'border-safarii-mint/40 bg-safarii-mint/[0.08]' : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15'].join(' ')}
                    key={dest.id}
                    onClick={() => handleDestinationSelect(dest.id)}
                    type="button"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="arabic text-[0.8rem] font-semibold text-safarii-ivory">{dest.city}</p>
                        <p className="arabic mt-0.5 text-[0.78rem] text-safarii-smoke">{dest.subtitle}</p>
                      </div>
                      <MapPinned className={isActive ? 'text-safarii-mint' : 'text-safarii-smoke/50'} size={16} strokeWidth={1.8} />
                    </div>
                  </button>
                )
              })}

              {/* Status message */}
              <div className="mt-auto rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="arabic text-[0.82rem] leading-[1.7] text-safarii-ivory/82">
                  {page.passengerApp.stepMessages[currentStep - 1]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── COL 2: Booking flow + Agency dashboard ── */}
        <div className="flex flex-col gap-2.5 border-l border-white/[0.06] p-3.5 xl:p-4">
          {/* Booking */}
          <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03]">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2.5">
              <p className="arabic text-[0.88rem] font-semibold text-safarii-ivory">{page.booking.title}</p>
              <BusFront className="text-safarii-mint" size={18} strokeWidth={1.8} />
            </div>
            <div className="flex flex-1 flex-col p-3">
              <AnimatePresence mode="popLayout">
                {!ticketVisible ? (
                  <motion.div animate={{ opacity: 1, y: 0 }} className="flex flex-1 flex-col gap-2" exit={{ opacity: 0, y: -8 }} initial={{ opacity: 0, y: 8 }} key="booking" transition={{ duration: 0.24 }}>
                    {selectedDestination.trips.map((trip) => {
                      const isSel = trip.id === selectedTripId
                      return (
                        <button
                          className={['w-full rounded-xl border p-2.5 text-right transition duration-200', isSel ? 'border-safarii-gold/40 bg-safarii-gold/[0.08]' : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15'].join(' ')}
                          key={trip.id}
                          onClick={() => handleTripSelect(trip.id)}
                          type="button"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <p className="arabic text-[0.8rem] font-semibold text-safarii-ivory">{trip.name}</p>
                              <p className="text-[0.78rem] text-safarii-smoke" dir="ltr">{trip.time}</p>
                            </div>
                            <p className="text-[0.82rem] font-semibold text-safarii-gold" dir="ltr">{trip.price}</p>
                          </div>
                        </button>
                      )
                    })}

                    {/* Summary + confirm */}
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="arabic text-[0.78rem] text-safarii-smoke">{page.booking.selectedOfferLabel}</p>
                          <p className="arabic mt-1 text-[0.8rem] font-semibold text-safarii-ivory">{selectedTrip.name}</p>
                        </div>
                        <CreditCard className="text-safarii-mint" size={18} strokeWidth={1.8} />
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[0.78rem] text-safarii-smoke" dir="ltr">
                        <span>{selectedTrip.time}</span>
                        <span className="text-safarii-gold">{selectedTrip.price}</span>
                      </div>
                    </div>

                    <motion.button
                      className="mt-auto rounded-xl bg-gradient-to-l from-safarii-mint to-[#9ff0cd] px-3 py-2.5 text-[0.8rem] font-semibold text-safarii-void shadow-[0_8px_24px_rgba(120,245,189,0.2)]"
                      onClick={handleConfirmBooking}
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      {confirmed ? page.booking.confirmButton.loading : page.booking.confirmButton.idle}
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div animate={{ opacity: 1, scale: 1, y: 0 }} className="flex flex-1 flex-col gap-2" exit={{ opacity: 0 }} initial={{ opacity: 0, scale: 0.97, y: 12 }} key="ticket" transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[0.78rem] text-safarii-mint" dir="ltr">{page.ticket.eyebrow}</p>
                        <p className="arabic mt-1 text-[0.84rem] font-semibold text-safarii-ivory">{page.ticket.title}</p>
                      </div>
                      <CheckCircle2 className="text-safarii-mint" size={22} strokeWidth={1.8} />
                    </div>
                    <motion.div
                      animate={{ boxShadow: ['0 0 0 rgba(120,245,189,0)', '0 0 20px rgba(120,245,189,0.15)', '0 0 0 rgba(120,245,189,0)'] }}
                      className="flex-1 rounded-xl border border-safarii-mint/20 bg-safarii-mint/[0.06] p-3"
                      transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2 }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="arabic text-[0.84rem] font-semibold text-safarii-ivory">{selectedDestination.city}</p>
                          <p className="arabic mt-1 text-[0.8rem] text-safarii-smoke">{selectedTrip.name}</p>
                        </div>
                        <Ticket className="shrink-0 text-safarii-gold" size={18} strokeWidth={1.8} />
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-[0.78rem]">
                        <div className="rounded-lg bg-white/[0.04] p-2">
                          <p className="text-safarii-smoke">{page.ticket.timeLabel}</p>
                          <p className="mt-1 font-semibold text-safarii-ivory" dir="ltr">{selectedTrip.time}</p>
                        </div>
                        <div className="rounded-lg bg-white/[0.04] p-2">
                          <p className="text-safarii-smoke">{page.ticket.priceLabel}</p>
                          <p className="mt-1 font-semibold text-safarii-ivory" dir="ltr">{selectedTrip.price}</p>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center justify-between rounded-lg bg-white/[0.04] px-2.5 py-2">
                        <div>
                          <p className="text-[0.72rem] text-safarii-smoke">{page.ticket.passengerIdLabel}</p>
                          <p className="mt-0.5 font-mono text-[0.82rem] text-safarii-ivory">{page.ticket.passengerIdValue}</p>
                        </div>
                        <QrCode className="text-safarii-mint" size={28} strokeWidth={1.7} />
                      </div>
                    </motion.div>
                    <p className="text-center text-[0.74rem] text-safarii-smoke/66">{page.ticket.syncedNote}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Agency dashboard */}
          <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03]">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2.5">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-safarii-gold/10 text-safarii-gold">
                  <LayoutDashboard size={14} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="arabic text-[0.88rem] font-semibold text-safarii-ivory">{page.agency.title}</p>
                  <p className="text-[0.72rem] text-safarii-smoke">{page.agency.subtitle}</p>
                </div>
              </div>
              <motion.div
                animate={{ opacity: dashboardReady ? 1 : 0.5 }}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[0.72rem] text-safarii-smoke"
              >
                {dashboardReady ? page.agency.state.synced : page.agency.state.pending}
              </motion.div>
            </div>
            <div className="grid grid-cols-3 gap-0 p-3">
              <div className="pr-3">
                <p className="arabic text-[0.78rem] text-safarii-smoke">{page.agency.metrics.bookingsLabel}</p>
                <p className="mt-1 text-[1.1rem] font-semibold text-safarii-ivory">
                  <AnimatedNumber value={metrics.bookings} />
                </p>
              </div>
              <div className="border-x border-white/[0.06] px-3">
                <p className="arabic text-[0.78rem] text-safarii-smoke">{page.agency.metrics.passengersLabel}</p>
                <p className="mt-1 text-[1.1rem] font-semibold text-safarii-ivory">
                  <AnimatedNumber value={metrics.passengers} />
                </p>
              </div>
              <div className="pl-3">
                <p className="arabic text-[0.78rem] text-safarii-smoke">{page.agency.metrics.revenueLabel}</p>
                <p className="mt-1 text-[1.1rem] font-semibold text-safarii-ivory">
                  <AnimatedNumber suffix={page.agency.metrics.revenueSuffix} value={metrics.revenue} />
                </p>
              </div>
            </div>
            <div className="mx-3 mb-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                animate={{ width: `${(metrics.revenue / 1100) * 100}%` }}
                className="h-full rounded-full bg-gradient-to-l from-safarii-mint to-safarii-gold"
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>

        {/* ── COL 3: Screenshot showcase ── */}
        <div className="flex flex-col justify-center gap-4 p-5 xl:p-6">
          <div>
            <p className="eyebrow-chip mb-3" dir="rtl">{page.screenshots.title}</p>
            <p className="arabic text-[0.8rem] text-safarii-smoke" dir="rtl">
              {page.sectionTitle.kicker}
            </p>
          </div>

          {/* Two phone frames */}
          <div className="grid flex-1 grid-cols-2 gap-4 xl:gap-5">
            <PhoneFrame
              alt={page.screenshots.items[0].alt}
              label={page.screenshots.items[0].label}
              src={prototypeShotA}
            />
            <PhoneFrame
              alt={page.screenshots.items[1].alt}
              label={page.screenshots.items[1].label}
              src={prototypeShotB}
            />
          </div>

          <p className="text-center text-[0.65rem] text-safarii-smoke/50" dir="ltr">{page.screenshots.badge}</p>
        </div>
      </div>
    </div>
  )
}

export default Prototype
