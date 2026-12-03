import { useEffect, useRef } from 'react'
import { FiArrowDown, FiGithub, FiMail } from 'react-icons/fi'
import { email, githubUrl } from '../data/social'

export default function Hero() {
  const sectionRef = useRef(null)

  // El halo de color sigue al puntero (solo con ratón y sin "reducir movimiento")
  useEffect(() => {
    const el = sectionRef.current
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el || !fine || reduce) return undefined
    let frame = 0
    let x = 0.5
    let y = 0.4
    const apply = () => {
      frame = 0
      el.style.setProperty('--mx', `${x * 100}%`)
      el.style.setProperty('--my', `${y * 100}%`)
      el.style.setProperty('--px', `${(x - 0.5) * 40}px`)
      el.style.setProperty('--py', `${(y - 0.5) * 40}px`)
    }
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      x = (e.clientX - r.left) / r.width
      y = (e.clientY - r.top) / r.height
      if (!frame) frame = requestAnimationFrame(apply)
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 sm:items-center sm:pb-24"
      style={{ '--mx': '50%', '--my': '40%', '--px': '0px', '--py': '0px' }}
    >
      {/* Fondo: manchas de color en movimiento + foco que sigue al ratón */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out"
          style={{ transform: 'translate3d(var(--px), var(--py), 0)' }}
        >
          <div className="blob absolute -left-[10%] top-[5%] h-[55vmax] w-[55vmax] rounded-full bg-violet/45 blur-[90px]" />
          <div
            className="blob absolute right-[-15%] top-[20%] h-[45vmax] w-[45vmax] rounded-full bg-magenta/35 blur-[90px]"
            style={{ animationDelay: '-5s' }}
          />
          <div
            className="blob absolute bottom-[-25%] left-[30%] h-[40vmax] w-[40vmax] rounded-full bg-coral/30 blur-[90px]"
            style={{ animationDelay: '-9s' }}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(600px circle at var(--mx) var(--my), rgba(255,194,75,0.16), transparent 60%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-night" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <p className="hero-fade text-lg text-mist sm:text-xl" style={{ animationDelay: '80ms' }}>
          Hola, soy
        </p>

        <h1 className="mt-2 font-extrabold leading-[0.88] tracking-[-0.045em] text-[clamp(4.5rem,19vw,17rem)]">
          <span className="block overflow-hidden pb-[0.04em]">
            <span className="hero-line text-sunset hero-name block" style={{ animationDelay: '150ms' }}>
              Manuel
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em] pl-[8vw]">
            <span
              className="hero-line text-sunset hero-name block"
              style={{ animationDelay: '300ms, -2s' }}
            >
              Rodas
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-[1fr_auto] md:items-end">
          <p
            className="hero-fade max-w-xl text-xl leading-snug text-ink/90 sm:text-2xl"
            style={{ animationDelay: '750ms' }}
          >
            Desarrollador web full-stack en Extremadura. Convierto ideas en
            aplicaciones rápidas, cuidadas y fáciles de usar, del diseño en Figma
            al despliegue.
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-3" style={{ animationDelay: '900ms' }}>
            <a
              href="#proyectos"
              className="press bg-sunset rounded-full px-7 py-3.5 text-lg font-semibold text-night shadow-[0_10px_40px_-10px_rgba(240,71,154,0.7)]"
            >
              Ver proyectos
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub de Manuel Rodas"
              className="press grid h-13 w-13 place-items-center rounded-full border border-ink/20 text-xl text-ink transition-colors hover:border-ink/60"
            >
              <FiGithub />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Enviar un email a Manuel Rodas"
              className="press grid h-13 w-13 place-items-center rounded-full border border-ink/20 text-xl text-ink transition-colors hover:border-ink/60"
            >
              <FiMail />
            </a>
          </div>
        </div>
      </div>

      <a
        href="#sobre-mi"
        aria-label="Bajar a Sobre mí"
        className="hero-fade absolute bottom-6 right-6 hidden h-12 w-12 place-items-center rounded-full border border-ink/20 text-mist transition-colors hover:text-ink sm:grid"
        style={{ animationDelay: '1100ms' }}
      >
        <FiArrowDown className="text-xl" />
      </a>
    </section>
  )
}
