import { FiArrowDown } from 'react-icons/fi'
import { socialLinks } from '../data/social'

function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[90vh] items-center overflow-hidden scroll-mt-24"
    >
      {/* Glow decorativo de fondo */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -right-40 h-96 w-96 rounded-full bg-brand-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-24 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-500">
          Hola, soy
        </p>

        <h1 className="font-display text-5xl font-bold leading-tight sm:text-6xl md:text-7xl">
          <span className="bg-gradient-to-r from-brand-500 to-brand-400 bg-clip-text text-transparent">
            Manuel Rodas
          </span>
        </h1>

        <p className="mt-3 font-mono text-sm text-neutral-500 dark:text-neutral-500">
          @Nuel2004
        </p>

        <p className="mt-4 text-xl text-neutral-600 dark:text-neutral-400 sm:text-2xl">
          Desarrollador Web Full-Stack en formación
        </p>

        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-neutral-600 dark:text-neutral-400">
          Estudiante de 2º de DAW. Construyo aplicaciones web modernas con
          React, TypeScript y Tailwind CSS, y me apasiona llevar las ideas del
          diseño en Figma al código.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#proyectos"
            className="rounded-full bg-gradient-to-r from-brand-500 to-brand-400 px-7 py-3 font-semibold text-neutral-950 transition hover:shadow-lg hover:shadow-brand-500/30"
          >
            Ver proyectos
          </a>
          <a
            href="#contacto"
            className="rounded-full border border-neutral-300 px-7 py-3 font-semibold text-neutral-700 transition hover:border-brand-500 hover:text-brand-500 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-brand-400 dark:hover:text-brand-400"
          >
            Contáctame
          </a>
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          {socialLinks.map(({ name, url, icon: Icon }) => {
            const isMailto = url.startsWith('mailto:')
            return (
              <a
                key={name}
                href={url}
                aria-label={name}
                target={isMailto ? undefined : '_blank'}
                rel={isMailto ? undefined : 'noreferrer'}
                className="text-2xl text-neutral-500 transition hover:text-brand-500 dark:text-neutral-400 dark:hover:text-brand-400"
              >
                <Icon />
              </a>
            )
          })}
        </div>

        <a
          href="#sobre-mi"
          aria-label="Ir a la sección Sobre mí"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-neutral-400 transition hover:text-brand-500 dark:text-neutral-600 dark:hover:text-brand-400"
        >
          <FiArrowDown className="animate-bounce text-2xl" />
        </a>
      </div>
    </section>
  )
}

export default Hero
