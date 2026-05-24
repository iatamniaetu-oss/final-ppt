import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Lightbulb, ClipboardCheck, GitBranch, Database,
  Layout, Code2, Cpu, ShieldCheck,
} from 'lucide-react'
import { useThemeMode } from '../themeMode'
import c1 from '../assets/certificates/certificate-1.jpg'
import c2 from '../assets/certificates/certificate-2.jpg'
import c3 from '../assets/certificates/certificate-3.jpg'
import c4 from '../assets/certificates/certificate-4.jpg'
import classDiagram from '../assets/digramme/class.png'
import useCaseDiagram from '../assets/digramme/usecase.png'

const CERTS = [c1, c2, c3, c4]
const DEVELOPMENT_FOCUS = {
  type: 'development-focus',
  title: 'SAFARII Engineering Ecosystem',
  sub: 'Realtime Transport Architecture',
  intro: 'Cloud-native mobility platform with realtime tracking and AI-assisted engineering workflows.',
  architecture: [
    { label: 'Passenger App', meta: 'Flutter · Dart', detail: 'Booking, tracking, QR access' },
    { label: 'Realtime APIs', meta: 'Supabase Edge', detail: 'Auth, events, trip state' },
    { label: 'Supabase Backend', meta: 'PostgreSQL · RLS', detail: 'Secure SaaS data layer' },
    { label: 'GPS / Maps / AI Engine', meta: 'Mapbox · MCP', detail: 'Live location, routing, assisted ops' },
    { label: 'Company Dashboard', meta: 'Next.js · React', detail: 'Fleet, analytics, operations' },
  ],
  heroTags: ['Realtime APIs', 'Supabase', 'Mapbox', 'AI-assisted Workflow'],
  secondaryGroups: [
    { label: 'Frontend Layer', items: ['Next.js', 'React', 'Flutter', 'Tailwind CSS'] },
    { label: 'Data Foundation', items: ['PostgreSQL', 'RLS Policies', 'Auth', 'Realtime Channels'] },
    { label: 'Engineering Tooling', items: ['TypeScript', 'Dart', 'Git/GitHub', 'Figma', 'Postman'] },
  ],
  aiWorkflow: [
    'Prompt-assisted debugging',
    'Schema exploration',
    'Documentation support',
    'MCP Integration',
  ],
  capabilities: [
    { title: 'Passenger Experience', detail: 'Booking · Tracking · QR Access' },
    { title: 'Driver Workflow', detail: 'Trips · Live Status · QR Validation' },
    { title: 'Company Platform', detail: 'Fleet · Analytics · Operations' },
  ],
}
const DIAGRAMS = [
  { id: 'use-case', label: 'Use Case', title: 'Use Case Diagram', sub: 'System Modeling · Use Case Diagram', src: useCaseDiagram },
  { id: 'class', label: 'Class', title: 'Class Diagram', sub: 'System Modeling · Class Diagram', src: classDiagram },
]

/* ── Timeline math ────────────────────────────────────────
   9 equal columns: Sep(1) → May(9)
   Each column = 100/9 ≈ 11.11 %
   W(m, w) → left-% position   m=1..9  w=1..4
──────────────────────────────────────────────────────── */
const W = (m, w = 1) => ((m - 1 + (w - 1) / 4) / 9) * 100

/* ── Phase data ───────────────────────────────────────── */
const PHASES = [
  {
    num: '1', Icon: Lightbulb, color: '#22c55e',
    title: 'IDEA & INITIAL STUDY',
    titleAr: 'الفكرة والدراسة الأولية',
    summaryAr: 'اختيار الفكرة وفهم إشكالية النقل',
    short: 'فكرة',
    tasks: ['Project discussion and idea selection', 'Initial study of transport problems'],
    s: W(1,4), e: W(2,1),
    bg: 'rgba(22,163,74,0.52)', border: 'rgba(34,197,94,0.82)',
  },
  {
    num: '2', Icon: ClipboardCheck, color: '#22c55e',
    title: 'REQUIREMENTS ANALYSIS',
    titleAr: 'تحليل المتطلبات',
    summaryAr: 'تحديد المستخدمين والوظائف الأساسية',
    short: 'متطلبات',
    tasks: ['Define system requirements', 'Identify user types (User, Driver, Company)'],
    s: W(2,1), e: W(2,4),
    bg: 'rgba(22,163,74,0.52)', border: 'rgba(34,197,94,0.82)',
  },
  {
    num: '3', Icon: GitBranch, color: '#22c55e',
    title: 'SYSTEM MODELING',
    titleAr: 'نمذجة النظام',
    summaryAr: 'مخططات الاستخدام، التسلسل، والفئات',
    short: 'نمذجة',
    tasks: ['Use Case Diagram', 'Sequence Diagram', 'Activity Diagram', 'Class Diagram'],
    diagrams: DIAGRAMS,
    s: W(2,4), e: W(3,4),
    bg: 'rgba(22,163,74,0.52)', border: 'rgba(34,197,94,0.82)',
  },
  {
    num: '4', Icon: Database, color: '#22c55e',
    title: 'DATABASE DESIGN',
    titleAr: 'تصميم قاعدة البيانات',
    summaryAr: 'بناء نموذج البيانات على Supabase',
    short: 'بيانات',
    tasks: ['Create database using Supabase (PostgreSQL)'],
    s: W(3,2), e: W(4,1),
    bg: 'rgba(22,163,74,0.52)', border: 'rgba(34,197,94,0.82)',
  },
  {
    num: '5', Icon: Layout, color: '#22c55e',
    title: 'UI/UX DESIGN',
    titleAr: 'تصميم الواجهات',
    summaryAr: 'واجهات المستخدم والسائق وتجربة الاستخدام',
    short: 'واجهات',
    tasks: ['Design interfaces for User and Driver', 'Apply usability principles (HFM)'],
    s: W(3,4), e: W(4,2),
    bg: 'rgba(22,163,74,0.52)', border: 'rgba(34,197,94,0.82)',
  },
  {
    num: '6', Icon: Code2, color: '#10b981',
    title: 'DEVELOPMENT',
    titleAr: 'التطوير البرمجي',
    summaryAr: 'تطبيقات الهاتف، لوحة الشركات، ولوحة الإدارة',
    short: 'تطوير',
    tasks: ['User Mobile App (booking, tracking)', 'Driver App (trip management)', 'Company Web Platform', 'Admin Dashboard'],
    focus: DEVELOPMENT_FOCUS,
    s: W(4,2), e: W(6,1),
    bg: 'rgba(16,185,129,0.55)', border: 'rgba(52,211,153,0.85)',
    interruption: true,
  },
  {
    num: '7', Icon: Cpu, color: '#a78bfa',
    title: 'ADVANCED FEATURES & INTEGRATION',
    titleAr: 'الميزات المتقدمة والدمج',
    summaryAr: 'GPS، المزامنة، الأداء، والتحليل الذكي',
    short: 'ميزات',
    tasks: ['GPS Tracking', 'Data synchronisation', 'Performance optimization', 'AI-based planning'],
    s: W(6,1), e: W(7,4),
    bg: 'rgba(109,40,217,0.55)', border: 'rgba(139,92,246,0.85)',
  },
  {
    num: '8', Icon: ShieldCheck, color: '#60a5fa',
    title: 'TESTING & DEBUGGING',
    titleAr: 'الاختبار والتحسين',
    summaryAr: 'اختبار النظام، إصلاح الأخطاء، والتحسين النهائي',
    short: 'اختبار',
    tasks: ['System testing', 'Bug fixing', 'Final improvements'],
    s: W(8,1), e: W(8,4),
    bg: 'rgba(29,78,216,0.58)', border: 'rgba(59,130,246,0.85)',
    done: true,
  },
]

const DAY_PHASES = PHASES.map((phase) => {
  const palette = {
    '#22c55e': { color: '#0f766e', bg: 'rgba(15,118,110,0.12)', border: 'rgba(15,118,110,0.28)' },
    '#10b981': { color: '#0f766e', bg: 'rgba(15,118,110,0.14)', border: 'rgba(15,118,110,0.30)' },
    '#a78bfa': { color: '#475569', bg: 'rgba(71,85,105,0.12)', border: 'rgba(71,85,105,0.26)' },
    '#60a5fa': { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.28)' },
  }[phase.color] ?? { color: '#0f766e', bg: 'rgba(15,118,110,0.12)', border: 'rgba(15,118,110,0.28)' }

  return {
    ...phase,
    color: palette.color,
    bg: palette.bg,
    border: palette.border,
  }
})

/* ── Courses ─────────────────────────────────────────── */
const COURSES = [
  { num: '01', date: '2026/04/13', sub: 'مبادئ الأعمال والابتكار في الخدمات', certIdx: 3 },
  { num: '02', date: '2026/04/21', sub: 'تسيير مؤسسات النقل وسلسة الأعمال',   certIdx: 2 },
  { num: '03', date: '2026/04/29', sub: 'إدارة المخاطر · المالية وإدارة الأداء', certIdx: 1 },
  { num: '04', date: '2026/05/07', sub: 'إعداد مخطط الأعمال (BPP) ونموذج الأعمال (BMC)', certIdx: 0 },
]

const MONTHS = ['SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY']
const MONTHS_AR = ['سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر', 'يناير', 'فبراير', 'مارس', 'أبريل', 'ماي']

/* Interruption zone — January */
const INTR_S = W(5, 1)    // ≈ 44.44 %
const INTR_E = W(6, 1)    // ≈ 55.56 %

/* Courses panel starts at April */
const APR_START = W(8, 1) // ≈ 77.78 %

/* Bar width helper — decides label strategy */
const bw = (ph) => ph.e - ph.s   // width in %

/* ════════════════════════════════════════════════════════
   LIGHTBOX
════════════════════════════════════════════════════════ */
function Lightbox({ item, onClose }) {
  const src = item?.src ?? CERTS[item?.certIdx]
  const title = item?.title ?? item?.sub
  const subtitle = item?.sub
  const isDevelopmentFocus = item?.type === 'development-focus'
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const dragStart = useRef(null)

  useEffect(() => {
    setZoom(1)
    setOffset({ x: 0, y: 0 })
    dragStart.current = null
  }, [src])

  const setClampedZoom = (nextZoom) => {
    const clamped = Math.min(Math.max(nextZoom, 1), 4)
    setZoom(clamped)
    if (clamped === 1) setOffset({ x: 0, y: 0 })
  }

  const zoomBy = (step) => setClampedZoom(zoom + step)
  const resetView = () => {
    setZoom(1)
    setOffset({ x: 0, y: 0 })
  }

  const handleWheel = (event) => {
    event.preventDefault()
    setClampedZoom(zoom + (event.deltaY > 0 ? -0.18 : 0.18))
  }

  const handlePointerDown = (event) => {
    if (zoom <= 1) return
    event.currentTarget.setPointerCapture(event.pointerId)
    dragStart.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      offsetX: offset.x,
      offsetY: offset.y,
    }
  }

  const handlePointerMove = (event) => {
    if (!dragStart.current) return
    setOffset({
      x: dragStart.current.offsetX + event.clientX - dragStart.current.pointerX,
      y: dragStart.current.offsetY + event.clientY - dragStart.current.pointerY,
    })
  }

  const stopDragging = () => {
    dragStart.current = null
  }

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(16px)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative mx-5 flex max-h-[90vh] w-[min(94vw,1120px)] flex-col overflow-hidden rounded-2xl"
            style={{ border: '1px solid rgba(120,245,189,0.35)', boxShadow: '0 0 40px rgba(34,197,94,0.18)' }}
            initial={{ scale: 0.86, y: 24 }} animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.90, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3"
                 style={{ background: 'rgba(4,16,10,0.98)' }}>
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-safarii-mint" />
                <span className="truncate text-sm font-semibold text-safarii-ivory/90">{title}</span>
                {subtitle && subtitle !== title && (
                  <span className="hidden text-xs font-medium text-safarii-smoke sm:inline">{subtitle}</span>
                )}
              </div>
              {!isDevelopmentFocus && (
                <div className="flex shrink-0 items-center gap-1.5">
                  <button type="button" onClick={() => zoomBy(-0.35)} className="gantt-lightbox-control" aria-label="Zoom out">
                    -
                  </button>
                  <span className="min-w-10 text-center font-mono text-[0.58rem] font-bold text-safarii-mint/80">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button type="button" onClick={() => zoomBy(0.35)} className="gantt-lightbox-control" aria-label="Zoom in">
                    +
                  </button>
                  <button type="button" onClick={resetView} className="gantt-lightbox-reset">
                    Reset
                  </button>
                </div>
              )}
              <button onClick={onClose}
                className="flex h-7 w-7 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white">
                ✕
              </button>
            </div>
            {isDevelopmentFocus ? (
              <div className="gantt-dev-focus relative h-[78vh] overflow-y-auto px-7 py-6">
                <div className="gantt-dev-topology" />
                <div className="gantt-dev-grid-overlay" />

                <motion.div
                  className="relative z-10 grid grid-cols-[1.08fr_0.92fr] gap-5"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <section className="gantt-dev-hero">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="gantt-dev-kicker">AI & Smart Mobility Infrastructure</p>
                        <h2 className="mt-2 max-w-xl text-[1.75rem] font-black leading-[1.05] tracking-normal text-safarii-ivory">
                          Realtime Platform Architecture
                        </h2>
                        <p className="mt-3 max-w-lg text-[0.82rem] font-semibold leading-6 text-safarii-ivory/72">
                          {item.intro}
                        </p>
                      </div>
                      <div className="gantt-dev-orbit" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>

                    <div className="gantt-architecture-flow mt-4">
                      {item.architecture.map((node, index) => (
                        <div key={node.label} className={`gantt-architecture-node ${index === 2 ? 'is-core' : ''}`}>
                          <div className="flex items-center justify-between gap-3">
                            <p>{node.label}</p>
                            <span>{String(index + 1).padStart(2, '0')}</span>
                          </div>
                          <small>{node.meta}</small>
                          <em>{node.detail}</em>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.heroTags.map((tag) => (
                        <span key={tag} className="gantt-dev-hero-pill">{tag}</span>
                      ))}
                    </div>
                  </section>

                  <aside className="flex flex-col gap-3">
                    <motion.section
                      className="gantt-ai-workflow"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.42, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="gantt-dev-card-title">AI-assisted Engineering Workflow</p>
                      <div className="mt-4 grid gap-2">
                        {item.aiWorkflow.map((workflow) => (
                          <div key={workflow} className="gantt-ai-row">
                            <span />
                            <p>{workflow}</p>
                          </div>
                        ))}
                      </div>
                    </motion.section>

                    <div className="grid gap-3">
                      {item.secondaryGroups.map((group, index) => (
                        <motion.section
                          key={group.label}
                          className="gantt-dev-card"
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.42, delay: 0.18 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <p className="gantt-dev-card-title">{group.label}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {group.items.map((tech, techIndex) => (
                              <span key={tech} className={techIndex > 2 ? 'gantt-dev-pill is-secondary' : 'gantt-dev-pill'}>
                                {tech}
                              </span>
                            ))}
                          </div>
                        </motion.section>
                      ))}
                    </div>

                    <motion.section
                      className="gantt-capability-showcase"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.42, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {item.capabilities.map((capability) => (
                        <article key={capability.title} className="gantt-capability-card">
                          <p>{capability.title}</p>
                          <span>{capability.detail}</span>
                        </article>
                      ))}
                    </motion.section>
                  </aside>
                </motion.div>
              </div>
            ) : (
              <div
                className="gantt-lightbox-viewport flex h-[78vh] w-full items-center justify-center overflow-hidden bg-white"
                onWheel={handleWheel}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={stopDragging}
                onPointerCancel={stopDragging}
                onPointerLeave={stopDragging}
                style={{ cursor: zoom > 1 ? (dragStart.current ? 'grabbing' : 'grab') : 'zoom-in' }}
              >
                <img
                  alt={title}
                  draggable="false"
                  src={src}
                  className="max-h-full max-w-full select-none object-contain"
                  style={{
                    transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                    transformOrigin: 'center center',
                    transition: dragStart.current ? 'none' : 'transform 140ms ease-out',
                  }}
                />
              </div>
            )}
            <div className="border-t border-white/10 px-4 py-2 text-center" style={{ background: 'rgba(4,16,10,0.98)' }}>
              <span className="font-mono text-[0.42rem] uppercase tracking-widest text-white/35">
                {isDevelopmentFocus ? 'Development focus: stack, workflow, and deliverables' : 'Use +/- or mouse wheel to zoom, then drag the image'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ══════════════════════════════════════════════════════
   BAR LABEL — adapts to bar width
══════════════════════════════════════════════════════ */
function BarLabel({ ph }) {
  const width = bw(ph)
  const Icon  = ph.Icon

  /* Very narrow bar < 3.5 % : icon only */
  if (width < 3.5) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Icon size={14} style={{ color: ph.color, opacity: 0.9 }} />
      </div>
    )
  }

  /* Narrow bar: compact text only */
  if (width < 12) {
    return (
      <div className="flex h-full w-full items-center justify-center px-1.5">
        <span className="gantt-bar-short arabic text-[0.82rem] font-black leading-none" style={{ color: ph.color }}>
          {ph.short}
        </span>
      </div>
    )
  }

  /* Normal bar : icon + full title */
  return (
    <div className="relative flex h-full w-full items-center gap-2 overflow-hidden px-3" dir="rtl">
      {/* left glow */}
      <div className="pointer-events-none absolute inset-0"
           style={{ background: `linear-gradient(90deg, ${ph.color}25 0%, transparent 55%)` }} />
      <Icon size={15} style={{ color: ph.color, flexShrink: 0, opacity: 0.90 }} />
      <span className="gantt-bar-title arabic relative text-[0.86rem] font-black leading-tight text-white/95">
        {width < 22 ? ph.short : ph.titleAr}
      </span>
      {ph.focus && (
        <span className="relative mr-auto rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[0.58rem] font-black uppercase tracking-wide text-white/82">
          Stack
        </span>
      )}
      {ph.done && (
        <svg className="relative mr-auto shrink-0" width="16" height="16" viewBox="0 0 16 16">
          <circle cx="8" cy="8" r="7.5" fill="rgba(29,78,216,0.40)"
                  stroke="rgba(59,130,246,0.90)" strokeWidth="1"/>
          <path d="M4.5 8l2.5 2.5 4.5-4.5" stroke="rgba(147,197,253,0.95)"
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      )}
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   PRODUCTION PLAN — Fullscreen Gantt (no template)
════════════════════════════════════════════════════════ */
function ProductionPlan() {
  const themeMode = useThemeMode()
  const isDayMode = themeMode === 'day'
  const [activeCert, setActiveCert] = useState(null)
  const phases = isDayMode ? DAY_PHASES : PHASES

  return (
    <div className="gantt-board absolute inset-0 overflow-hidden" style={{ background: '#060f0a' }} dir="rtl">

      <Lightbox item={activeCert} onClose={() => setActiveCert(null)} />

      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0" style={{
        background:
          (isDayMode
            ? 'radial-gradient(ellipse 70% 50% at 25% 50%, rgba(15,118,110,0.04) 0%, transparent 100%),' +
              'radial-gradient(ellipse 45% 60% at 90% 80%, rgba(100,116,139,0.04) 0%, transparent 100%)'
            : 'radial-gradient(ellipse 70% 50% at 25% 50%, rgba(34,197,94,0.055) 0%, transparent 100%),' +
              'radial-gradient(ellipse 45% 60% at 90% 80%, rgba(109,40,217,0.055) 0%, transparent 100%)'),
      }} />

      {/* ══════════════════════════════════════════════════
          TOP BAR — 38px
      ══════════════════════════════════════════════════ */}
      <div className="relative z-10 flex h-[64px] shrink-0 items-center justify-between border-b border-white/[0.09] px-6"
           dir="rtl"
           style={{ background: isDayMode ? 'rgba(255,255,255,0.88)' : 'rgba(6,15,10,0.90)', backdropFilter: 'blur(6px)', borderColor: isDayMode ? 'rgba(148,163,184,0.24)' : undefined }}>
        {/* Left: eyebrow + title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 rounded-full border px-3.5 py-1.5"
               style={{ background: isDayMode ? 'rgba(15,118,110,0.08)' : 'rgba(34,197,94,0.08)', borderColor: isDayMode ? 'rgba(15,118,110,0.2)' : 'rgba(34,197,94,0.25)' }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: isDayMode ? 'rgba(15,118,110,0.7)' : 'rgba(120,245,189,0.7)' }} />
            <span className={`arabic text-[0.82rem] font-black ${isDayMode ? 'text-slate-700' : 'text-safarii-mint/85'}`}>06 · الجدول الزمني</span>
          </div>
          <div>
            <h1 className={`arabic text-[1.25rem] font-black leading-none ${isDayMode ? 'text-slate-900' : 'text-white/95'}`}>
              الجدول الزمني لتطوير SAFARII
            </h1>
            <p className={`mt-1 font-mono text-[0.66rem] font-bold uppercase tracking-widest ${isDayMode ? 'text-slate-500' : 'text-white/42'}`}>
              SOFTWARE ENGINEERING PROJECT TIMELINE
            </p>
          </div>
        </div>

        {/* Right: legend */}
        <div className="flex items-center gap-3">
          {[
            { bg: isDayMode ? 'rgba(15,118,110,0.60)' : 'rgba(22,163,74,0.72)',  label: 'مدة المهمة' },
            { arrow: true,                  label: 'اعتماد زمني' },
            { stripe: true,                 label: 'فترة توقف' },
            { bg: isDayMode ? 'rgba(161,98,7,0.60)' : 'rgba(251,191,36,0.65)', label: 'دورات حضورية' },
          ].map(({ bg, arrow, stripe, label }) => (
            <span key={label} className="flex items-center gap-1.5">
              {stripe ? (
                <span className="h-2 w-5 rounded-sm flex-shrink-0"
                      style={{ background: isDayMode ? 'repeating-linear-gradient(90deg,rgba(15,118,110,0.24) 0,rgba(15,118,110,0.24) 2px,transparent 2px,transparent 5px)' : 'repeating-linear-gradient(90deg,rgba(255,255,255,0.35) 0,rgba(255,255,255,0.35) 2px,transparent 2px,transparent 5px)' }} />
              ) : arrow ? (
                <svg width="16" height="8" viewBox="0 0 16 8" className="shrink-0">
                  <line x1="0" y1="4" x2="11" y2="4" stroke={isDayMode ? 'rgba(15,118,110,0.65)' : 'rgba(34,197,94,0.65)'} strokeWidth="1.2"/>
                  <polygon points="11,1.5 15.5,4 11,6.5" fill={isDayMode ? 'rgba(15,118,110,0.65)' : 'rgba(34,197,94,0.65)'}/>
                </svg>
              ) : (
                <span className="h-2 w-5 shrink-0 rounded-sm" style={{ background: bg }} />
              )}
              <span className={`gantt-legend-label arabic text-[0.68rem] font-bold ${isDayMode ? 'text-slate-500' : 'text-white/52'}`}>{label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          MAIN CHART — fills rest of height
      ══════════════════════════════════════════════════ */}
      <div className="relative z-10 flex flex-row" style={{ height: 'calc(100% - 64px)' }}>

        {/* ── LABEL COLUMN ── */}
        <div className="flex w-[316px] shrink-0 flex-col" style={{ borderLeft: '1px solid rgba(255,255,255,0.16)' }}>

          {/* Month ruler spacer */}
          <div className="flex h-11 shrink-0 items-center border-b border-white/[0.08] px-4"
               style={{ background: isDayMode ? 'rgba(255,255,255,0.68)' : 'rgba(255,255,255,0.022)', borderColor: isDayMode ? 'rgba(148,163,184,0.18)' : undefined }}>
            <span className={`gantt-section-label arabic text-[0.88rem] font-black ${isDayMode ? 'text-slate-500' : 'text-white/55'}`}>
              المراحل والمهام
            </span>
          </div>

          {/* 8 Phase label rows */}
          {phases.map((ph, i) => (
            <div key={ph.num}
              className="flex flex-1 items-center gap-3 border-b border-white/[0.05] px-4"
              style={{ background: i % 2 === 0 ? (isDayMode ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.014)') : 'transparent', borderColor: isDayMode ? 'rgba(148,163,184,0.14)' : undefined }}>
              {/* Icon badge */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                   style={{ background: `${ph.color}1a`, border: `1.5px solid ${ph.color}38` }}>
                <ph.Icon size={17} style={{ color: ph.color }} strokeWidth={1.8} />
              </div>
              <div className="min-w-0 text-right" dir="rtl">
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-mono text-[0.68rem] font-black shrink-0" style={{ color: ph.color }}>
                    {ph.num}
                  </span>
                  <span className={`gantt-phase-title arabic text-[0.98rem] font-black leading-tight ${isDayMode ? 'text-slate-800' : 'text-white/94'}`}>
                    {ph.titleAr}
                  </span>
                </div>
                <p className={`gantt-task-line arabic text-[0.72rem] font-semibold leading-snug ${isDayMode ? 'text-slate-500' : 'text-white/68'}`}>{ph.summaryAr}</p>
                {ph.diagrams && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {ph.diagrams.map((diagram) => (
                      <button
                        key={diagram.id}
                        type="button"
                        onClick={() => setActiveCert(diagram)}
                        className="gantt-diagram-button rounded-full border px-2 py-0.5 text-[0.52rem] font-bold uppercase tracking-wide transition"
                        style={{
                          background: isDayMode ? 'rgba(15,118,110,0.08)' : 'rgba(120,245,189,0.08)',
                          borderColor: isDayMode ? 'rgba(15,118,110,0.20)' : 'rgba(120,245,189,0.35)',
                          color: isDayMode ? '#0f766e' : 'rgba(120,245,189,0.85)',
                        }}
                      >
                        {diagram.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ── TIMELINE AREA ── */}
        <div className="relative flex flex-1 flex-col">

          {/* Month ruler */}
          <div className="flex h-11 shrink-0 border-b border-white/[0.09]"
               style={{ background: isDayMode ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.028)', borderColor: isDayMode ? 'rgba(148,163,184,0.18)' : undefined }}>
            {MONTHS.map((m, i) => (
              <div key={m} className="relative flex flex-1 items-center justify-center">
                <div className={`absolute inset-y-0 right-0 w-px ${isDayMode ? 'bg-slate-300/70' : 'bg-white/[0.08]'}`} />
                {/* W1-W4 tick marks */}
                <div className={`absolute inset-y-0 right-1/4 w-px ${isDayMode ? 'bg-slate-300/40' : 'bg-white/[0.03]'}`} />
                <div className={`absolute inset-y-0 right-2/4 w-px ${isDayMode ? 'bg-slate-300/40' : 'bg-white/[0.03]'}`} />
                <div className={`absolute inset-y-0 right-3/4 w-px ${isDayMode ? 'bg-slate-300/40' : 'bg-white/[0.03]'}`} />
                <div className="text-center leading-none">
                  <span className={`gantt-month block font-mono text-[0.68rem] font-black uppercase tracking-wide ${isDayMode ? 'text-slate-600' : 'text-white/70'}`}>{m}</span>
                  <span className={`arabic mt-1 block text-[0.62rem] font-bold ${isDayMode ? 'text-slate-400' : 'text-white/42'}`}>{MONTHS_AR[i]}</span>
                </div>
              </div>
            ))}
          </div>

          {/* ── BARS AREA ── */}
          <div className="relative flex flex-1 flex-col">

            {/* Alternating column shading */}
            <div className="pointer-events-none absolute inset-0 flex">
              {MONTHS.map((_, i) => (
                <div key={i} className={`flex-1 border-l last:border-0 ${isDayMode ? 'border-slate-200/40' : 'border-white/[0.04]'}`}
                     style={{ background: i % 2 === 0 ? 'transparent' : (isDayMode ? 'rgba(255,255,255,0.68)' : 'rgba(255,255,255,0.012)') }} />
              ))}
            </div>

            {/* ── INTERRUPTION ZONE (z 6, above bars) ── */}
            <div
              className="pointer-events-none absolute inset-y-0 z-[6]"
              style={{
                right: `${INTR_S}%`,
                width: `${INTR_E - INTR_S}%`,
                background: isDayMode
                  ? 'linear-gradient(180deg, rgba(15,118,110,0.05), rgba(15,118,110,0.02)), repeating-linear-gradient(90deg, rgba(15,118,110,0.05) 0, rgba(15,118,110,0.05) 3px, transparent 3px, transparent 9px)'
                  : 'linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02)), repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 3px, transparent 3px, transparent 9px)',
                borderRight: isDayMode ? '2px dashed rgba(15,118,110,0.25)' : '2px dashed rgba(255,255,255,0.38)',
                borderLeft:  isDayMode ? '2px dashed rgba(15,118,110,0.25)' : '2px dashed rgba(255,255,255,0.38)',
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                {/* Graduation cap */}
                <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
                  <polygon points="11,2 21,8 11,14 1,8" fill="rgba(255,255,255,0.20)" stroke="rgba(255,255,255,0.32)" strokeWidth="1"/>
                  <line x1="21" y1="8" x2="21" y2="15" stroke="rgba(255,255,255,0.32)" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M4 10.5v4.5a7 7 0 0014 0v-4.5" stroke="rgba(255,255,255,0.20)" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
                </svg>
                <span className={`gantt-interruption-title arabic text-[0.82rem] font-black ${isDayMode ? 'text-slate-500' : 'text-white/62'}`}>فترة توقف</span>
                <span className={`gantt-interruption-copy arabic text-[0.62rem] ${isDayMode ? 'text-slate-400' : 'text-white/42'}`}>قيود أكاديمية</span>
              </div>
            </div>

            {/* ── COURSES PANEL — overlaid on Apr-May zone, rows 1–6 ── */}
            <motion.div
              className="absolute left-0 top-0 z-[9] flex flex-col"
              style={{
                right:          `${APR_START}%`,
                height:         '72%',
                background:     isDayMode ? 'rgba(255,255,255,0.92)' : 'rgba(5,18,10,0.96)',
                border:         isDayMode ? '2px solid rgba(161,98,7,0.28)' : '2px solid rgba(251,191,36,0.55)',
                borderRadius:   '0 0 16px 0',
                backdropFilter: 'blur(12px)',
                boxShadow:      isDayMode ? 'inset 0 0 30px rgba(161,98,7,0.05), 0 8px 36px rgba(15,23,42,0.08)' : 'inset 0 0 30px rgba(251,191,36,0.07), 0 8px 36px rgba(0,0,0,0.5)',
              }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              {/* Panel header */}
              <div className="flex shrink-0 flex-col items-center justify-center border-b border-safarii-gold/25 px-3 py-3"
                   style={{ background: isDayMode ? 'rgba(161,98,7,0.10)' : 'rgba(251,191,36,0.16)', borderColor: isDayMode ? 'rgba(161,98,7,0.18)' : undefined }}>
                <p className={`arabic text-[0.98rem] font-black leading-tight ${isDayMode ? 'text-amber-700' : 'text-safarii-gold'}`}>دورات حضورية</p>
                <p className={`font-mono text-[0.54rem] font-bold uppercase tracking-widest ${isDayMode ? 'text-amber-700/55' : 'text-safarii-gold/62'}`}>IN-PERSON COURSES</p>
              </div>

              {/* 4 course items */}
              <div className="flex flex-1 flex-col">
                {COURSES.map((c, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setActiveCert(c)}
                    className="group flex flex-1 items-center gap-2.5 border-b border-white/[0.07] px-3 last:border-0"
                    style={{ background: 'transparent' }}
                    whileHover={{ background: isDayMode ? 'rgba(161,98,7,0.06)' : 'rgba(251,191,36,0.10)' }}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.30, delay: 0.45 + i * 0.08 }}
                    dir="rtl"
                  >
                    {/* Num bubble */}
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[0.7rem] font-black"
                         style={{ background: isDayMode ? 'rgba(161,98,7,0.12)' : 'rgba(251,191,36,0.25)', border: isDayMode ? '1.5px solid rgba(161,98,7,0.30)' : '1.5px solid rgba(251,191,36,0.60)', color: isDayMode ? '#a16207' : '#fbbf24' }}>
                      {c.num}
                    </div>
                    <div className="min-w-0 text-right">
                      <p className={`gantt-course-date font-mono text-[0.7rem] font-bold leading-tight ${isDayMode ? 'text-amber-700/90' : 'text-safarii-gold/92'}`}>{c.date}</p>
                      <p className={`gantt-course-title arabic mt-0.5 text-[0.68rem] font-semibold leading-snug line-clamp-2 ${isDayMode ? 'text-slate-700' : 'text-white/82'}`}>{c.sub}</p>
                      <p className={`gantt-course-action mt-0.5 font-mono text-[0.44rem] transition-colors ${isDayMode ? 'text-teal-700/40 group-hover:text-teal-700/65' : 'text-safarii-mint/45 group-hover:text-safarii-mint/75'}`}>
                        ↗ click to view certificate
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* ── 8 PHASE BAR ROWS (flex-1 = equal height) ── */}
            {PHASES.map((ph, i) => (
              <div
                key={ph.num}
                className="relative flex flex-1 items-center border-b border-white/[0.05]"
                style={{ background: i % 2 === 0 ? (isDayMode ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.01)') : 'transparent', borderColor: isDayMode ? 'rgba(148,163,184,0.12)' : undefined }}
              >
                {/* Dependency connector (sequential phases only) */}
                {i > 0 && PHASES[i-1].e <= ph.s && (
                  <div
                    className="pointer-events-none absolute z-[5]"
                    style={{
                      right:  `${PHASES[i-1].e}%`,
                      bottom: '50%',
                      width:  '1px',
                      height: '100%',
                      borderRight: `1.5px dashed ${isDayMode ? 'rgba(15,118,110,0.32)' : `${PHASES[i-1].color}50`}`,
                    }}
                  />
                )}

                {/* ── BAR ── */}
                <motion.div
                  className={`absolute overflow-hidden rounded-2xl ${ph.focus ? 'cursor-pointer' : ''}`}
                  role={ph.focus ? 'button' : undefined}
                  tabIndex={ph.focus ? 0 : undefined}
                  onClick={() => ph.focus && setActiveCert(ph.focus)}
                  onKeyDown={(event) => {
                    if (!ph.focus) return
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setActiveCert(ph.focus)
                    }
                  }}
                  style={{
                    right:           `${ph.s}%`,
                    left:            `${100 - ph.e}%`,
                    top:             '15%',
                    bottom:          '15%',
                    background:      ph.bg,
                    border:          `1.5px solid ${ph.border}`,
                    transformOrigin: 'right center',
                    zIndex:          4,
                    boxShadow:       ph.focus ? `0 3px 24px ${ph.color}30, inset 0 0 0 1px rgba(255,255,255,0.08)` : `0 3px 18px ${ph.color}16`,
                  }}
                  whileHover={ph.focus ? { y: -1, boxShadow: `0 6px 30px ${ph.color}44, inset 0 0 0 1px rgba(255,255,255,0.12)` } : undefined}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.80, delay: 0.05 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <BarLabel ph={ph} />

                  {/* Interruption hatching inside Development bar */}
                  {ph.interruption && (
                    <div className="pointer-events-none absolute inset-0"
                         style={{
                           right: `${((INTR_S - ph.s) / (ph.e - ph.s)) * 100}%`,
                           width: `${((INTR_E - INTR_S) / (ph.e - ph.s)) * 100}%`,
                           background: isDayMode ? 'repeating-linear-gradient(90deg,rgba(15,118,110,0.15) 0,rgba(15,118,110,0.15) 3px,transparent 3px,transparent 8px)' : 'repeating-linear-gradient(90deg,rgba(0,0,0,0.30) 0,rgba(0,0,0,0.30) 3px,transparent 3px,transparent 8px)',
                         }} />
                  )}
                </motion.div>
              </div>
            ))}
          </div>{/* end bars area */}
        </div>{/* end timeline area */}
      </div>{/* end main chart */}
    </div>
  )
}

export default ProductionPlan
