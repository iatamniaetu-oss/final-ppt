import { motion } from 'framer-motion'
import { BusFront, GraduationCap, MapPinned, Users2 } from 'lucide-react'
import logoPlaceholder from '../assets/logo/logo-placeholder.svg'
import GlassCard from '../components/GlassCard'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('cover')

function Cover() {
  return (
    <div className="deck-slide !px-4 !py-4 lg:!px-6 lg:!py-6 xl:!px-8 xl:!py-7 overflow-y-auto sm:overflow-hidden">
      <div className="deck-grid grid-cols-1 items-stretch sm:grid-cols-[0.94fr_1.06fr] sm:items-center">
        <div className="relative h-full overflow-hidden rounded-[1.8rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(120,245,189,0.12),transparent_28%),linear-gradient(180deg,rgba(6,16,12,0.88),rgba(4,10,8,0.96))] p-4 sm:p-5 lg:p-6 xl:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_78%,rgba(120,245,189,0.18),transparent_20%),radial-gradient(circle_at_78%_18%,rgba(216,179,92,0.12),transparent_22%)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />

          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div className="asset-plate w-[10.5rem] p-3 sm:w-[11.5rem]">
                <img alt="Safarii logo placeholder" className="h-14 w-full object-contain sm:h-16" src={logoPlaceholder} />
              </div>
              <span className="eyebrow-chip">
                <MapPinned className="ml-2" size={16} strokeWidth={1.8} />
                {page.chipLabel}
              </span>
            </div>

            <div className="relative mx-auto mt-3 flex h-[14rem] w-full max-w-[34rem] items-end justify-center sm:mt-4 sm:h-[17rem] lg:h-[21rem] xl:h-[26rem]">
              <motion.div
                animate={{ opacity: [0.55, 1, 0.55], scale: [1, 1.04, 1] }}
                className="absolute bottom-3 h-28 w-28 rounded-full border border-safarii-mint/30 bg-safarii-mint/10 blur-md"
                transition={{ duration: 4.8, repeat: Infinity }}
              />
              <motion.div
                animate={{ opacity: [0.24, 0.46, 0.24] }}
                className="absolute bottom-0 h-10 w-[78%] rounded-full border border-safarii-mint/35"
                transition={{ duration: 3.6, repeat: Infinity }}
              />
              <motion.div
                animate={{ opacity: [0.16, 0.35, 0.16], scale: [1, 1.03, 1] }}
                className="absolute bottom-[-0.3rem] h-20 w-[92%] rounded-full border border-safarii-mint/20"
                transition={{ duration: 4.4, repeat: Infinity }}
              />

              <svg className="absolute inset-0 h-full w-full" fill="none" viewBox="0 0 520 360">
                <motion.path
                  animate={{ pathLength: [0.18, 1, 1] }}
                  d="M470 34C418 72 402 101 372 130C327 174 282 166 244 198C210 226 203 262 170 291C146 311 117 316 76 317"
                  initial={{ pathLength: 0 }}
                  stroke="rgba(120,245,189,0.86)"
                  strokeDasharray="7 12"
                  strokeLinecap="round"
                  strokeWidth="4"
                  transition={{ duration: 2.5, ease: 'easeInOut' }}
                />
                <motion.path
                  animate={{ opacity: [0.2, 0.55, 0.2] }}
                  d="M470 34C418 72 402 101 372 130C327 174 282 166 244 198C210 226 203 262 170 291C146 311 117 316 76 317"
                  initial={{ opacity: 0.2 }}
                  stroke="rgba(216,179,92,0.34)"
                  strokeLinecap="round"
                  strokeWidth="16"
                  transition={{ duration: 4.2, repeat: Infinity }}
                />
              </svg>

              {page.points.map((point) => (
                <motion.div
                  animate={{ opacity: [0.55, 1, 0.55], scale: [1, 1.05, 1] }}
                  className={`absolute ${point.position}`}
                  key={point.label}
                  transition={{ duration: 3.4, repeat: Infinity }}
                >
                  <div className="h-3.5 w-3.5 rounded-full bg-safarii-mint shadow-[0_0_18px_rgba(120,245,189,0.8)]" />
                  <p className="mt-2 text-xs text-safarii-smoke">{point.label}</p>
                </motion.div>
              ))}

              <motion.div
                animate={{
                  x: [16, -8, -38, -76, -120, -164, -202, -238],
                  y: [8, 22, 44, 70, 98, 134, 168, 186],
                }}
                className="absolute right-6 top-6 sm:right-10 sm:top-8 lg:right-16"
                transition={{ duration: 8.2, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
              >
                <div className="flex h-16 w-24 items-center justify-center rounded-[1.5rem] border border-safarii-mint/25 bg-[linear-gradient(180deg,rgba(5,18,13,0.96),rgba(9,30,22,0.96))] text-safarii-mint shadow-[0_20px_45px_rgba(0,0,0,0.42)] xl:h-20 xl:w-28">
                  <BusFront size={34} strokeWidth={1.75} />
                </div>
              </motion.div>

              <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[28rem] items-center justify-between rounded-[1.4rem] border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl">
                <div>
                  <p className="text-xs text-safarii-smoke">{page.bottomStats.experienceLabel}</p>
                  <p className="mt-1 text-sm font-semibold text-safarii-ivory">{page.bottomStats.experienceValue}</p>
                </div>
                <div>
                  <p className="text-xs text-safarii-smoke">{page.bottomStats.impactLabel}</p>
                  <p className="mt-1 text-sm font-semibold text-safarii-ivory">{page.bottomStats.impactValue}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex h-full min-h-0 flex-col gap-4">
          <SectionTitle eyebrow={page.sectionTitle.eyebrow} kicker={page.sectionTitle.kicker} title={page.sectionTitle.title} />

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1 lg:overflow-visible lg:pr-0">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <GlassCard className="p-4 sm:p-5 xl:p-6">
                <p className="text-sm font-semibold text-safarii-mint">{page.cards.projectTitleLabel}</p>
                <p className="mt-3 text-[1.08rem] leading-8 text-safarii-ivory xl:text-[1.25rem] xl:leading-9">{page.cards.projectTitle}</p>
              </GlassCard>
              <GlassCard className="p-4 sm:p-5 xl:p-6">
                <p className="text-sm font-semibold text-safarii-mint">{page.cards.brandLabel}</p>
                <p className="rtl-mix mt-3 text-[1.08rem] leading-8 text-safarii-ivory xl:text-[1.25rem] xl:leading-9" dir="rtl">
                  <span className="ltr-inline">{page.cards.brandName}</span>
                </p>
              </GlassCard>
            </div>

            <GlassCard className="p-4 sm:p-5 xl:p-6">
              <div className="mb-3 flex items-center gap-3">
                <Users2 className="text-safarii-gold" size={20} strokeWidth={1.8} />
                <p className="text-sm font-semibold text-safarii-gold">{page.cards.teamLabel}</p>
              </div>
              <div className="grid grid-cols-1 gap-2.5 text-[0.98rem] leading-7 text-safarii-ivory sm:grid-cols-2 xl:text-[1.05rem] xl:leading-8">
                {page.cards.teamMembers.map((member) => (
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-2.5" key={member}>
                    {member}
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <GlassCard className="p-4 sm:p-5 xl:p-6" subtle>
                <div className="mb-3 flex items-center gap-3">
                  <GraduationCap className="text-safarii-mint" size={20} strokeWidth={1.8} />
                  <p className="text-sm font-semibold text-safarii-mint">{page.cards.supervisorsLabel}</p>
                </div>
                {page.cards.supervisors.map((line) => (
                  <p className="text-[0.98rem] leading-7 text-safarii-ivory xl:text-[1.05rem] xl:leading-8" key={line}>
                    {line}
                  </p>
                ))}
              </GlassCard>

              <GlassCard className="p-4 sm:p-5 xl:p-6" subtle>
                <p className="text-sm font-semibold text-safarii-gold">{page.cards.identityLabel}</p>
                <p className="mt-3 text-[0.98rem] leading-7 text-safarii-ivory xl:text-[1.05rem] xl:leading-8">{page.cards.identityText}</p>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cover
