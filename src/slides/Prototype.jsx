import { AnimatePresence, motion } from 'framer-motion'
import {
  BusFront,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  LayoutDashboard,
  MapPinned,
  Phone,
  QrCode,
  Ticket,
  TrendingUp,
  Users,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import prototypeShotA from '../assets/prototype/prototype-shot-a.svg'
import prototypeShotB from '../assets/prototype/prototype-shot-b.svg'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('prototype')

const destinations = page.destinations

const baseMetrics = {
  bookings: 128,
  passengers: 312,
  revenue: 980,
}

const bookedMetrics = {
  bookings: 129,
  passengers: 314,
  revenue: 1022,
}

const screenshots = [
  {
    src: prototypeShotA,
    alt: page.screenshots.items[0].alt,
    label: page.screenshots.items[0].label,
  },
  {
    src: prototypeShotB,
    alt: page.screenshots.items[1].alt,
    label: page.screenshots.items[1].label,
  },
]

function AnimatedNumber({ suffix = '', value }) {
  const [displayValue, setDisplayValue] = useState(value)
  const previousValueRef = useRef(value)

  useEffect(() => {
    let frameId
    let start
    const initialValue = previousValueRef.current
    const delta = value - initialValue
    const duration = 700

    const tick = (timestamp) => {
      if (start === undefined) {
        start = timestamp
      }

      const progress = Math.min((timestamp - start) / duration, 1)
      const nextValue = Math.round(initialValue + delta * progress)
      setDisplayValue(nextValue)

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick)
      } else {
        previousValueRef.current = value
      }
    }

    frameId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [value])

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  )
}

function Prototype() {
  const [selectedDestinationId, setSelectedDestinationId] = useState(destinations[1].id)
  const [selectedTripId, setSelectedTripId] = useState(destinations[1].trips[0].id)
  const [bookingPhase, setBookingPhase] = useState('selection')

  const selectedDestination = useMemo(
    () => destinations.find((destination) => destination.id === selectedDestinationId) ?? destinations[0],
    [selectedDestinationId],
  )

  const selectedTrip = useMemo(
    () => selectedDestination.trips.find((trip) => trip.id === selectedTripId) ?? selectedDestination.trips[0],
    [selectedDestination, selectedTripId],
  )

  const confirmed = bookingPhase === 'confirmed' || bookingPhase === 'ticket' || bookingPhase === 'dashboard'
  const ticketVisible = bookingPhase === 'ticket' || bookingPhase === 'dashboard'
  const dashboardReady = bookingPhase === 'dashboard'

  const currentStep = dashboardReady ? 5 : ticketVisible ? 4 : confirmed ? 3 : selectedTripId ? 2 : 1
  const metrics = dashboardReady ? bookedMetrics : baseMetrics

  useEffect(() => {
    if (bookingPhase !== 'confirmed') {
      return undefined
    }

    const ticketTimer = window.setTimeout(() => {
      setBookingPhase('ticket')
    }, 450)

    const dashboardTimer = window.setTimeout(() => {
      setBookingPhase('dashboard')
    }, 1050)

    return () => {
      window.clearTimeout(ticketTimer)
      window.clearTimeout(dashboardTimer)
    }
  }, [bookingPhase])

  const handleDestinationSelect = (destinationId) => {
    const nextDestination = destinations.find((destination) => destination.id === destinationId) ?? destinations[0]

    setSelectedDestinationId(nextDestination.id)
    setSelectedTripId(nextDestination.trips[0].id)
    setBookingPhase('selection')
  }

  const handleTripSelect = (tripId) => {
    setSelectedTripId(tripId)
    setBookingPhase('selection')
  }

  const handleConfirmBooking = () => {
    setBookingPhase('confirmed')
  }

  return (
    <div className="deck-slide">
      <div className="deck-grid grid-cols-[0.72fr_1.28fr] items-center">
        <div className="flex h-full flex-col gap-4">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />

          <GlassCard className="p-4 xl:p-5" subtle>
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-safarii-mint/12 text-safarii-mint">
                <Phone size={20} strokeWidth={1.8} />
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-safarii-gold/12 text-safarii-gold">
                <LayoutDashboard size={20} strokeWidth={1.8} />
              </div>
            </div>
            <p className="text-sm font-semibold text-safarii-mint">{page.simulationValue.label}</p>
            <p className="mt-3 text-[1rem] leading-7 text-safarii-ivory xl:text-[1.08rem] xl:leading-8">{page.simulationValue.text}</p>
          </GlassCard>

          <GlassCard className="p-4 xl:p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-safarii-gold">{page.screenshots.title}</p>
              <span className="text-xs text-safarii-smoke">{page.screenshots.badge}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {screenshots.map((shot) => (
                <div className="asset-plate p-2" key={shot.label}>
                  <img alt={shot.alt} className="h-24 w-full rounded-[1rem] object-cover xl:h-28" src={shot.src} />
                  <p className="mt-2 text-[0.82rem] text-safarii-smoke xl:text-[0.9rem]">{shot.label}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="grid h-full grid-cols-[0.86fr_1fr_0.86fr] gap-3 xl:gap-4">
          <GlassCard className="flex h-full flex-col p-4 xl:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-safarii-mint/12 text-safarii-mint">
                  <Phone size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-base font-semibold text-safarii-ivory">{page.passengerApp.title}</p>
                  <p className="text-xs text-safarii-smoke">{page.passengerApp.subtitle}</p>
                </div>
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-safarii-smoke">
                {page.passengerApp.stepTemplate.replace('{step}', String(currentStep))}
              </div>
            </div>

            <div className="space-y-2.5">
              {destinations.map((destination) => {
                const isActive = destination.id === selectedDestinationId

                return (
                  <button
                    className={[
                      'w-full rounded-[1.2rem] border p-3 text-right transition duration-200',
                      isActive
                        ? 'border-safarii-mint/50 bg-safarii-mint/12 ring-1 ring-safarii-mint/20'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]',
                    ].join(' ')}
                    key={destination.id}
                    onClick={() => handleDestinationSelect(destination.id)}
                    type="button"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[0.98rem] font-semibold text-safarii-ivory xl:text-[1.05rem]">{destination.city}</p>
                        <p className="mt-1.5 text-xs leading-6 text-safarii-smoke xl:text-sm">{destination.subtitle}</p>
                      </div>
                      <MapPinned className={isActive ? 'text-safarii-mint' : 'text-safarii-smoke'} size={20} strokeWidth={1.8} />
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="mt-4 rounded-[1.2rem] border border-white/10 bg-white/[0.03] p-4">
              <p className="text-sm font-semibold text-safarii-gold">{page.passengerApp.statusTitle}</p>
              <p className="mt-3 text-[0.96rem] leading-7 text-safarii-ivory xl:text-[1rem] xl:leading-8">
                {page.passengerApp.stepMessages[currentStep - 1]}
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex h-full flex-col p-4 xl:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-base font-semibold text-safarii-ivory">{page.booking.title}</p>
                <p className="text-xs text-safarii-smoke">{selectedDestination.city}</p>
              </div>
              <BusFront className="text-safarii-mint" size={24} strokeWidth={1.8} />
            </div>

            <AnimatePresence mode="popLayout">
              {!ticketVisible ? (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full flex-col"
                  exit={{ opacity: 0, y: -12 }}
                  initial={{ opacity: 0, y: 12 }}
                  key="booking-flow"
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <div className="space-y-2.5">
                    {selectedDestination.trips.map((trip) => {
                      const isSelected = trip.id === selectedTripId

                      return (
                        <button
                          className={[
                            'w-full rounded-[1.25rem] border p-3 text-right transition duration-200',
                            isSelected
                              ? 'border-safarii-gold/50 bg-safarii-gold/12 ring-1 ring-safarii-gold/20'
                              : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]',
                          ].join(' ')}
                          key={trip.id}
                          onClick={() => handleTripSelect(trip.id)}
                          type="button"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <p className="text-[1rem] font-semibold text-safarii-ivory xl:text-[1.08rem]">{trip.name}</p>
                              <p className="mt-1.5 text-xs text-safarii-smoke xl:text-sm">
                                {trip.time} - {page.booking.tripHint}
                              </p>
                            </div>
                            <div className="text-left" dir="ltr">
                              <p className="text-[1rem] font-semibold text-safarii-gold xl:text-[1.08rem]">{trip.price}</p>
                              <p className="mt-2 text-xs text-safarii-smoke">{page.booking.perPassenger}</p>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-4 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-safarii-smoke">{page.booking.selectedOfferLabel}</p>
                        <p className="mt-2 text-[1.02rem] font-semibold text-safarii-ivory xl:text-[1.12rem]">{selectedTrip.name}</p>
                      </div>
                      <CreditCard className="text-safarii-mint" size={22} strokeWidth={1.8} />
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm text-safarii-smoke" dir="ltr">
                      <span>{selectedTrip.time}</span>
                      <span>{selectedTrip.price}</span>
                    </div>
                  </div>

                  <motion.button
                    className="mt-auto rounded-[1.25rem] bg-gradient-to-l from-safarii-mint to-[#9ff0cd] px-4 py-3.5 text-[1rem] font-semibold text-safarii-void shadow-[0_18px_40px_rgba(120,245,189,0.18)]"
                    onClick={handleConfirmBooking}
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {confirmed ? page.booking.confirmButton.loading : page.booking.confirmButton.idle}
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="flex h-full flex-col"
                  exit={{ opacity: 0, scale: 0.98, y: -8 }}
                  initial={{ opacity: 0, scale: 0.96, y: 18 }}
                  key="digital-ticket"
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-safarii-mint">{page.ticket.eyebrow}</p>
                      <p className="mt-2 text-[1.18rem] font-semibold text-safarii-ivory xl:text-[1.3rem]">{page.ticket.title}</p>
                    </div>
                    <CheckCircle2 className="text-safarii-mint" size={28} strokeWidth={1.8} />
                  </div>

                  <motion.div
                    animate={{
                      boxShadow: [
                        '0 0 0 rgba(120,245,189,0)',
                        '0 0 30px rgba(120,245,189,0.16)',
                        '0 0 0 rgba(120,245,189,0)',
                      ],
                    }}
                    className="rounded-[1.55rem] border border-safarii-mint/25 bg-[linear-gradient(180deg,rgba(120,245,189,0.1),rgba(255,255,255,0.03))] p-4"
                    transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 2.4 }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[1.15rem] font-semibold text-safarii-ivory xl:text-[1.25rem]">{selectedDestination.city}</p>
                        <p className="mt-2 text-sm text-safarii-smoke">{selectedTrip.name}</p>
                      </div>
                      <Ticket className="text-safarii-gold" size={24} strokeWidth={1.8} />
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-2xl bg-white/[0.04] p-4">
                        <p className="text-safarii-smoke">{page.ticket.timeLabel}</p>
                        <p className="mt-2 text-base font-semibold text-safarii-ivory">{selectedTrip.time}</p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.04] p-4">
                        <p className="text-safarii-smoke">{page.ticket.priceLabel}</p>
                        <p className="mt-2 text-base font-semibold text-safarii-ivory">{selectedTrip.price}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/[0.04] px-4 py-3">
                      <div>
                        <p className="text-sm text-safarii-smoke">{page.ticket.passengerIdLabel}</p>
                        <p className="mt-1 font-mono text-base text-safarii-ivory">{page.ticket.passengerIdValue}</p>
                      </div>
                      <QrCode className="text-safarii-mint" size={40} strokeWidth={1.7} />
                    </div>
                  </motion.div>

                  <div className="mt-auto rounded-[1.2rem] border border-white/10 bg-white/[0.04] px-4 py-3 text-center text-xs text-safarii-smoke">
                    {page.ticket.syncedNote}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>

          <GlassCard className="flex h-full flex-col p-4 xl:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-safarii-gold/12 text-safarii-gold">
                  <LayoutDashboard size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-base font-semibold text-safarii-ivory">{page.agency.title}</p>
                  <p className="text-xs text-safarii-smoke">{page.agency.subtitle}</p>
                </div>
              </div>
              <motion.div
                animate={{ opacity: dashboardReady ? 1 : 0.55 }}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-safarii-smoke"
              >
                {dashboardReady ? page.agency.state.synced : page.agency.state.pending}
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[1.2rem] border border-white/10 bg-white/[0.04] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <Users className="text-safarii-mint" size={20} strokeWidth={1.8} />
                  <TrendingUp className="text-safarii-gold" size={18} strokeWidth={1.8} />
                </div>
                <p className="text-sm text-safarii-smoke">{page.agency.metrics.bookingsLabel}</p>
                <p className="mt-2 text-[1.45rem] font-semibold text-safarii-ivory xl:text-[1.7rem]">
                  <AnimatedNumber value={metrics.bookings} />
                </p>
              </div>
              <div className="rounded-[1.2rem] border border-white/10 bg-white/[0.04] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <Users className="text-safarii-mint" size={20} strokeWidth={1.8} />
                  <span className="text-xs text-safarii-gold">{page.agency.metrics.liveBadge}</span>
                </div>
                <p className="text-sm text-safarii-smoke">{page.agency.metrics.passengersLabel}</p>
                <p className="mt-2 text-[1.45rem] font-semibold text-safarii-ivory xl:text-[1.7rem]">
                  <AnimatedNumber value={metrics.passengers} />
                </p>
              </div>
              <div className="col-span-2 rounded-[1.2rem] border border-white/10 bg-white/[0.04] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <CalendarDays className="text-safarii-mint" size={20} strokeWidth={1.8} />
                  <p className="text-xs text-safarii-smoke">{page.agency.metrics.revenueLabel}</p>
                </div>
                <p className="text-[1.45rem] font-semibold text-safarii-ivory xl:text-[1.7rem]">
                  <AnimatedNumber value={metrics.revenue} />
                  <span className="mr-1 text-base text-safarii-smoke">{page.agency.metrics.revenueSuffix}</span>
                </p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    animate={{ width: `${(metrics.revenue / 1100) * 100}%` }}
                    className="h-full rounded-full bg-gradient-to-l from-safarii-mint to-safarii-gold"
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-4">
              <p className="text-sm font-semibold text-safarii-gold">{page.agency.impact.title}</p>
              <AnimatePresence mode="wait">
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3"
                  initial={{ opacity: 0, y: 6 }}
                  key={dashboardReady ? 'synced' : 'pending'}
                  transition={{ duration: 0.22 }}
                >
                  <p className="text-[0.98rem] text-safarii-ivory xl:text-[1.04rem]">
                    {(dashboardReady ? page.agency.impact.headlineTemplateSynced : page.agency.impact.headlineTemplatePending).replace(
                      '{city}',
                      selectedDestination.city,
                    )}
                  </p>
                  <p className="mt-2 text-xs leading-6 text-safarii-smoke xl:text-sm xl:leading-7">
                    {dashboardReady ? page.agency.impact.noteSynced : page.agency.impact.notePending}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}

export default Prototype
