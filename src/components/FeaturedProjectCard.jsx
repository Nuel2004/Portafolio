import { FiFolder, FiGithub, FiExternalLink, FiFigma } from 'react-icons/fi'

export default function FeaturedProjectCard({ project }) {
  return (
    <article className="flex flex-col bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 transition-all hover:border-brand-500/50 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-5">
        <FiFolder className="text-3xl text-brand-500" aria-hidden="true" />
        {project.status && (
          <span className="bg-brand-500/10 text-brand-500 border border-brand-500/30 rounded-full px-3 py-1 text-xs font-medium">
            {project.status}
          </span>
        )}
      </div>

      <h3 className="font-display text-2xl font-semibold mb-3">
        {project.title}
      </h3>

      <p className="flex-1 text-neutral-600 dark:text-neutral-400 mb-6">
        {project.description}
      </p>

      <ul className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="text-xs font-mono text-neutral-600 dark:text-neutral-400"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-5 text-sm text-neutral-600 dark:text-neutral-400">
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Código de ${project.title} en GitHub`}
          className="inline-flex items-center gap-2 transition-colors hover:text-brand-500"
        >
          <FiGithub aria-hidden="true" />
          <span>Código</span>
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            aria-label={`Demo de ${project.title}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-brand-500"
          >
            <FiExternalLink aria-hidden="true" />
            <span>Demo</span>
          </a>
        )}
        {project.figma && (
          <a
            href={project.figma}
            target="_blank"
            rel="noreferrer"
            aria-label={`Diseño en Figma de ${project.title}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-brand-500"
          >
            <FiFigma aria-hidden="true" />
            <span>Figma</span>
          </a>
        )}
      </div>
    </article>
  )
}
