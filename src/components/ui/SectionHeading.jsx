function SectionHeading({ eyebrow, title, align = 'left', children }) {
  const isCenter = align === 'center'

  return (
    <div className={`mb-12 ${isCenter ? 'text-center' : 'text-left'}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-500">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold text-neutral-900 dark:text-neutral-50 sm:text-4xl">
        {title}
      </h2>
      <span
        className={`mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-brand-400 ${
          isCenter ? 'mx-auto' : ''
        }`}
        aria-hidden="true"
      />
      {children && (
        <p
          className={`mt-4 max-w-2xl text-neutral-600 dark:text-neutral-400 ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          {children}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
