import GlassCard from './GlassCard'

function MetricCard({ label, value, note }) {
  return (
    <GlassCard className="min-h-[160px] p-4 text-right lg:min-h-[180px] lg:p-5 xl:min-h-[210px] xl:p-7">
      <div className="mb-5 h-px w-12 bg-gradient-to-l from-safarii-mint to-transparent xl:mb-8 xl:w-16" />
      <p className="text-sm font-semibold text-safarii-mint/85">{label}</p>
      <p className="mt-3 text-[2rem] font-semibold leading-none text-safarii-ivory lg:text-[2.3rem] xl:mt-4 xl:text-[3.1rem]">
        {value}
      </p>
      {note ? <p className="mt-3 text-[0.95rem] leading-7 text-safarii-smoke lg:text-[1rem] xl:mt-5 xl:text-lg xl:leading-8">{note}</p> : null}
    </GlassCard>
  )
}

export default MetricCard
