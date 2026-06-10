import SectionHeading from './ui/SectionHeading'

const stats = [
  { value: '10+', label: 'Proyectos publicados' },
  { value: '2º', label: 'Curso de DAW' },
  { value: 'Full-Stack', label: 'Frontend y Backend' },
]

function About() {
  return (
    <section id="sobre-mi" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Sobre mí" title="¿Quién soy?" />

        <div className="grid items-start gap-10 md:grid-cols-[auto_1fr]">
          {/* Avatar: sustituir por <img src="..." alt="Manuel Rodas" className="h-40 w-40 rounded-full object-cover" /> cuando haya foto */}
          <div className="mx-auto flex h-40 w-40 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-400 shadow-lg shadow-brand-500/20 md:mx-0">
            <span className="font-display text-5xl font-bold text-neutral-950">
              MR
            </span>
          </div>

          <div className="space-y-5 leading-relaxed text-neutral-600 dark:text-neutral-400">
            <p>
              Soy estudiante de Desarrollo de Aplicaciones Web (DAW) en mi
              segundo curso, con una base sólida en JavaScript y TypeScript y
              experiencia práctica en React, Tailwind CSS y Three.js. También
              he trabajado con Java y Laravel en el lado del servidor.
            </p>
            <p>
              Actualmente desarrollo JHS, una plataforma real para la Cofradía
              Jesús Salvador de los Hombres de Montijo (Badajoz), con gestión
              de hermanos, seguimiento GPS de la procesión en tiempo real y
              tienda oficial.
            </p>
            <p>
              Busco mis primeras prácticas y oportunidades para seguir
              creciendo como desarrollador.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="rounded-xl border border-neutral-200 bg-white/50 p-6 text-center dark:border-neutral-800 dark:bg-neutral-900/50"
            >
              <p className="font-display text-3xl font-bold text-brand-500">
                {value}
              </p>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
