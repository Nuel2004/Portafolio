import { useRef } from 'react'
import useScrollProgress from '../hooks/useScrollProgress'
import Reveal from './ui/Reveal'

const statement =
  'Me gusta construir cosas que la gente usa de verdad. He creado la web de la cofradía Jesús Salvador de Montijo, desde el GPS de la procesión hasta la tienda online, y cuido cada detalle de la interfaz tanto como el código que la sostiene.'

const path = [
  {
    when: 'Titulado en 2026',
    title: 'Técnico Superior en Desarrollo de Aplicaciones Web',
    place: 'IES Albarregas, Mérida',
  },
  {
    when: 'Mar – Jun 2026',
    title: 'Prácticas como desarrollador full-stack',
    place: 'Veyve, Badajoz',
    detail: 'Front y back del nuevo creador de viajes con Laravel 12, React, Inertia y PostgreSQL, en un equipo de cuatro.',
  },
  {
    when: '2026 – ahora',
    title: 'Especialización en Inteligencia Artificial y Big Data',
    place: 'IES Albarregas, Mérida',
  },
]

function LitStatement() {
  const ref = useRef(null)
  const words = statement.split(' ')

  useScrollProgress(ref, (p) => {
    const spans = ref.current?.children
    if (!spans) return
    const lit = p * spans.length
    for (let i = 0; i < spans.length; i++) {
      const t = Math.min(1, Math.max(0, lit - i))
      spans[i].style.opacity = String(0.18 + t * 0.82)
    }
  })

  return (
    <p
      ref={ref}
      className="text-[clamp(1.75rem,4.2vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.02em]"
    >
      {words.map((w, i) => (
        <span key={i} style={{ opacity: 0.18, transition: 'opacity 120ms linear' }}>
          {w}{' '}
        </span>
      ))}
    </p>
  )
}

export default function About() {
  return (
    <section id="sobre-mi" className="scroll-mt-20 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="mb-10 text-xl text-mist">Sobre mí</h2>
        <div className="max-w-5xl">
          <LitStatement />
        </div>

        <ol className="mt-24 grid gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-3">
          {path.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 120} className="bg-night p-7 sm:p-9">
              <p className="text-sunset inline-block text-lg font-semibold">{step.when}</p>
              <h3 className="mt-4 text-2xl font-semibold leading-tight">{step.title}</h3>
              <p className="mt-2 text-mist">{step.place}</p>
              {step.detail && <p className="mt-4 leading-relaxed text-ink/75">{step.detail}</p>}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
