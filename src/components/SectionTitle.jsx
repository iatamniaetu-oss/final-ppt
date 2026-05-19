function SectionTitle({ align = 'right', eyebrow, kicker, title }) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-right'

  return (
    <div className={`flex max-w-4xl flex-col gap-0 ${alignment}`}>
      {eyebrow ? (
        <p className="eyebrow-chip mb-3 lg:mb-5">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-balance text-[clamp(1.85rem,2.4vw+1.1rem,4rem)] font-semibold leading-[1.14] text-safarii-ivory">
        {title}
      </h1>
      {kicker ? (
        <p className="mt-3 max-w-3xl text-[clamp(0.98rem,0.95vw+0.72rem,1.42rem)] leading-[clamp(1.55rem,1.25vw+1.25rem,2.35rem)] text-safarii-smoke lg:mt-5">
          {kicker}
        </p>
      ) : null}
    </div>
  )
}

export default SectionTitle
