function SectionTitle({ eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center'

  return (
    <div
      className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
      data-reveal
    >
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-accent-300/85">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold leading-tight text-text-100 sm:text-4xl">
        {title}
      </h2>
      <p className="muted-copy mt-4 text-sm sm:text-base">{description}</p>
    </div>
  )
}

export default SectionTitle