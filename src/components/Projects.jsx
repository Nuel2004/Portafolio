import SectionHeading from './ui/SectionHeading'
import { projects } from '../data/projects'
import FeaturedProjectCard from './FeaturedProjectCard'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="proyectos" className="scroll-mt-24 py-24">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading eyebrow="Proyectos" title="¿Qué he hecho?">
          Una selección de mis proyectos destacados y otros trabajos publicados
          en GitHub.
        </SectionHeading>

        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((project) => (
            <FeaturedProjectCard key={project.title} project={project} />
          ))}
        </div>

        <h3 className="font-display text-xl font-semibold mt-16 mb-6">
          Otros proyectos
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {others.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://github.com/Nuel2004?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="text-brand-500 hover:underline"
          >
            Ver todo en GitHub →
          </a>
        </div>
      </div>
    </section>
  )
}
