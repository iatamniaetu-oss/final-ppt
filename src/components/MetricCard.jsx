import GlassCard from './GlassCard'

function MetricCard({ label, note, value }) {
  return (
    <GlassCard className="flex flex-col p-5 xl:p-7">
      {/* Accent line */}
      <div className="mb-4 h-px w-10 bg-gradient-to-l from-safarii-mint to-transparent xl:mb-6 xl:w-14" />
      {/* Label */}
      <p className="arabic text-[0.85rem] font-semibold text-safarii-mint/80 xl:text-[0.95rem]">
        {label}
      </p>
      {/* Big value */}
      <p className="mt-3 font-display text-[2.2rem] font-semibold leading-none tracking-tight text-safarii-ivory xl:mt-4 xl:text-[2.8rem]">
        {value}
      </p>
      {/* Note */}
      {note ? (
        <p className="arabic mt-3 text-[0.9rem] leading-7 text-safarii-smoke xl:mt-4 xl:text-[0.98rem] xl:leading-8">
          {note}
        </p>
      ) : null}
    </GlassCard>
  )
}

export default MetricCard
