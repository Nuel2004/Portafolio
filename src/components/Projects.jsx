import SectionHeading from './ui/SectionHeading'
import { projects } from '../data/projects'
import FeaturedProjectCard from './FeaturedProjectCard'

export default function Projects() {
  const featured = projects.filter((p) => p.featured)

  return (
    <section id="proyectos" className="scroll-mt-24 py-24">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading eyebrow="Proyectos" title="¿Qué he hecho?">
          Una selección de mis proyectos principales.
        </SectionHeading>

        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((project) => (
            <FeaturedProjectCard key={project.title} project={project} />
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
