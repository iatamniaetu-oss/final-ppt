import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import certificate1 from '../assets/certificates/certificate-1.jpg'
import certificate2 from '../assets/certificates/certificate-2.jpg'
import certificate3 from '../assets/certificates/certificate-3.jpg'
import certificate4 from '../assets/certificates/certificate-4.jpg'
import SectionTitle from '../components/SectionTitle'
import { getPageContent } from '../data/content'

const page = getPageContent('certificates')
const certificateSources = [certificate1, certificate2, certificate3, certificate4]
const certificates = certificateSources.map((src, index) => ({ src, ...page.items[index] }))

/* ── Lightbox overlay ─────────────────────────────────────── */
function Lightbox({ cert, onClose }) {
  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            animate={{ scale: 1, y: 0 }}
            className="relative mx-4 flex max-h-[88vh] max-w-xl flex-col overflow-hidden rounded-2xl shadow-2xl"
            exit={{ scale: 0.92, y: 20 }}
            initial={{ scale: 0.88, y: 30 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            onClick={e => e.stopPropagation()}
          >
            <img
              alt={cert.alt}
              className="h-full w-full object-contain"
              src={cert.src}
            />
            {/* Close hint */}
            <button
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white/80 backdrop-blur-sm transition hover:bg-black/70"
              onClick={onClose}
            >
              ✕
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ── Single certificate card ──────────────────────────────── */
function CertificateFrame({ alt, caption, index, src, title, onOpen }) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="group flex cursor-pointer flex-col"
      initial={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.38, delay: index * 0.08 }}
      onClick={onOpen}
    >
      {/* Film-frame border */}
      <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-white shadow-keynote transition-all duration-300 group-hover:border-safarii-mint/40 group-hover:shadow-[0_8px_32px_rgba(120,245,189,0.15)]">
        {/* Corner accents */}
        <div className="pointer-events-none absolute left-2 top-2 z-10 h-4 w-4 border-l border-t border-safarii-mint/40 transition-opacity duration-300 group-hover:border-safarii-mint/80" />
        <div className="pointer-events-none absolute right-2 top-2 z-10 h-4 w-4 border-r border-t border-safarii-mint/40 transition-opacity duration-300 group-hover:border-safarii-mint/80" />
        <div className="pointer-events-none absolute bottom-2 left-2 z-10 h-4 w-4 border-b border-l border-safarii-mint/40 transition-opacity duration-300 group-hover:border-safarii-mint/80" />
        <div className="pointer-events-none absolute bottom-2 right-2 z-10 h-4 w-4 border-b border-r border-safarii-mint/40 transition-opacity duration-300 group-hover:border-safarii-mint/80" />

        {/* Zoom icon on hover */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-safarii-void/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
          <div className="rounded-full bg-safarii-mint/20 p-3 ring-1 ring-safarii-mint/40">
            <svg className="h-5 w-5 text-safarii-mint" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M11 8v6M8 11h6" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Certificate image — object-contain to preserve full document */}
        <img
          alt={alt}
          className="aspect-[4/3] w-full object-contain"
          src={src}
        />
      </div>

      {/* Label */}
      <div className="mt-3 px-1" dir="rtl">
        <h2 className="arabic text-[0.9rem] font-semibold leading-snug text-safarii-ivory xl:text-[0.96rem]">
          {title}
        </h2>
        <p className="arabic mt-1 text-[0.78rem] leading-[1.5] text-safarii-smoke xl:text-[0.84rem]">
          {caption}
        </p>
      </div>
    </motion.div>
  )
}

/* ── Main slide ───────────────────────────────────────────── */
function Certificates() {
  const [active, setActive] = useState(null)

  return (
    <div className="deck-slide certificates-slide">
      <Lightbox cert={active} onClose={() => setActive(null)} />

      <div className="deck-grid grid-rows-[auto_minmax(0,1fr)] gap-0" dir="rtl">
        {/* ── Header ── */}
        <div className="grid grid-cols-[1fr_auto] items-end gap-4 border-b border-white/[0.06] px-8 pb-4 pt-5 xl:px-12 xl:pb-4 xl:pt-6">
          <div className="ml-auto w-fit">
            <SectionTitle
              eyebrow={page.sectionTitle.eyebrow}
              kicker={page.sectionTitle.kicker}
              size="md"
              title={page.sectionTitle.title}
            />
          </div>
          <div className="glass-panel--subtle max-w-[24rem] shrink-0 rounded-2xl p-3 xl:p-4">
            <p className="arabic text-[0.84rem] font-semibold text-safarii-gold/80">{page.noteCard.title}</p>
            <p className="arabic mt-1 text-[0.84rem] leading-[1.55] text-safarii-smoke xl:text-[0.9rem]">
              {page.noteCard.text}
            </p>
          </div>
        </div>

        {/* ── 4 certificate cards ── */}
        <div className="grid min-h-0 grid-cols-2 gap-4 px-8 py-4 xl:grid-cols-4 xl:gap-5 xl:px-12 xl:py-4">
          {certificates.map((item, i) => (
            <CertificateFrame
              alt={item.alt}
              caption={item.caption}
              index={i}
              key={item.title}
              src={item.src}
              title={item.title}
              onOpen={() => setActive(item)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Certificates
