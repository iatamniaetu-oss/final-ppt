/**
 * SectionTitle — keynote-style slide heading
 * size: 'sm' | 'md' | 'lg' | 'hero'
 * align: 'right' | 'center'
 */
function SectionTitle({ align = 'right', eyebrow, kicker, size = 'lg', title }) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-end text-right'

  const titleSize = {
    sm: 'text-[clamp(1.4rem,1.8vw+0.9rem,2.4rem)] leading-[1.2]',
    md: 'text-[clamp(1.7rem,2.2vw+1rem,3.2rem)] leading-[1.18]',
    lg: 'text-[clamp(2rem,2.6vw+1.1rem,3.8rem)] leading-[1.15]',
    hero: 'text-[clamp(2.6rem,3.8vw+1.2rem,5.2rem)] leading-[1.12]',
  }[size] ?? 'text-[clamp(2rem,2.6vw+1.1rem,3.8rem)] leading-[1.15]'

  const kickerSize = {
    sm: 'text-[0.9rem] leading-[1.7]',
    md: 'text-[clamp(0.95rem,0.8vw+0.72rem,1.25rem)] leading-[1.7]',
    lg: 'text-[clamp(0.98rem,0.9vw+0.72rem,1.35rem)] leading-[1.72]',
    hero: 'text-[clamp(1.05rem,1vw+0.8rem,1.5rem)] leading-[1.75]',
  }[size] ?? 'text-[clamp(0.98rem,0.9vw+0.72rem,1.35rem)] leading-[1.72]'

  return (
    <div className={`flex max-w-4xl flex-col gap-0 ${alignClass}`}>
      {eyebrow ? (
        <p className="eyebrow-chip mb-3 lg:mb-4">
          {eyebrow}
        </p>
      ) : null}
      <h1 className={`arabic font-semibold text-safarii-ivory ${titleSize}`}>
        {title}
      </h1>
      {kicker ? (
        <p className={`arabic mt-3 max-w-3xl text-safarii-smoke lg:mt-4 ${kickerSize}`}>
          {kicker}
        </p>
      ) : null}
    </div>
  )
}

export default SectionTitle
