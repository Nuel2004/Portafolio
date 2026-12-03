import { useEffect, useRef } from 'react'
import { FiArrowUpRight, FiFigma, FiGithub } from 'react-icons/fi'
import { projects } from '../data/projects'
import { githubUrl } from '../data/social'

function ProjectCard({ project, index, total }) {
  const wrapRef = useRef(null)
  const cardRef = useRef(null)
  const isLast = index === total - 1

  // Al pasar la siguiente tarjeta por encima, esta se encoge y se oscurece
  useEffect(() => {
    const wrap = wrapRef.current
    const card = cardRef.current
    const next = wrap?.nextElementSibling
    if (isLast || !wrap || !card || !next) return undefined
    const mq = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    const update = () => {
      frame = 0
      if (!mq.matches) {
        card.style.transform = ''
        card.style.filter = ''
        return
      }
      const gap = next.getBoundingClientRect().top - wrap.getBoundingClientRect().top
      const p = Math.min(1, Math.max(0, 1 - gap / window.innerHeight))
      card.style.transform = `scale(${1 - p * 0.06})`
      card.style.filter = `brightness(${1 - p * 0.5})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [isLast])

  const [from, to] = project.colors
  const links = [
    project.demo && { href: project.demo, label: 'Ver demo', icon: FiArrowUpRight, primary: true },
    { href: project.repo, label: 'Código', icon: FiGithub },
    project.figma && { href: project.figma, label: 'Diseño', icon: FiFigma },
  ].filter(Boolean)

  return (
    <li ref={wrapRef} className="md:sticky" style={{ top: `${96 + index * 28}px` }}>
      <article
        ref={cardRef}
        className="grid origin-top overflow-hidden rounded-[2rem] border border-ink/10 bg-night-2 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.6)] will-change-transform md:min-h-[30rem] md:grid-cols-[1.1fr_1fr]"
      >
        {/* Portada con degradado propio de cada proyecto */}
        <div
          className="relative flex min-h-64 items-end overflow-hidden p-8 sm:p-10"
          style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
        >
          <div
            className="absolute -right-16 -top-16 h-72 w-72 rounded-full opacity-50 blur-2xl"
            style={{ background: to }}
            aria-hidden="true"
          />
          <p className="relative max-w-md text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-night">
            {project.highlight}
          </p>
        </div>

        <div className="flex flex-col p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">{project.title}</h3>
          </div>
          {project.status && (
            <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-saffron/15 px-3 py-1 text-sm font-medium text-saffron">
              <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
              {project.status}
            </p>
          )}
          <p className="mt-5 flex-1 text-lg leading-relaxed text-ink/80">{project.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologías">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-sm text-mist">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {links.map(({ href, label, icon: Icon, primary }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label} de ${project.title}`}
                className={`press inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold transition-colors ${
                  primary
                    ? 'bg-ink text-night hover:bg-saffron'
                    : 'border border-ink/20 text-ink hover:border-ink/60'
                }`}
              >
                <Icon aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </article>
    </li>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(2.5rem,7vw,6rem)] font-extrabold leading-none tracking-[-0.04em]">
            Proyectos
          </h2>
          <a
            href={`${githubUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="text-lg text-mist underline decoration-ink/30 underline-offset-8 transition-colors hover:text-ink hover:decoration-saffron"
          >
            Todos mis repositorios en GitHub
          </a>
        </div>

        <ol className="flex flex-col gap-8 md:gap-[18vh] md:pb-[10vh]">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} total={projects.length} />
          ))}
        </ol>
      </div>
    </section>
  )
}
