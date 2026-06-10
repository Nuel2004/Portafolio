import { FiFolder, FiGithub, FiExternalLink, FiFigma } from 'react-icons/fi'

export default function ProjectCard({ project }) {
  return (
    <article className="flex flex-col bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 transition-all hover:border-brand-500/50 hover:-translate-y-1">
      <div className="flex items-center justify-between mb-4">
        <FiFolder className="text-xl text-brand-500" aria-hidden="true" />
        <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`Código de ${project.title} en GitHub`}
            className="transition-colors hover:text-brand-500"
          >
            <FiGithub aria-hidden="true" />
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`Demo de ${project.title}`}
              className="transition-colors hover:text-brand-500"
            >
              <FiExternalLink aria-hidden="true" />
            </a>
          )}
          {project.figma && (
            <a
              href={project.figma}
              target="_blank"
              rel="noreferrer"
              aria-label={`Diseño en Figma de ${project.title}`}
              className="transition-colors hover:text-brand-500"
            >
              <FiFigma aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display text-lg font-semibold mb-2">
        {project.title}
      </h3>

      <p className="flex-1 text-sm text-neutral-600 dark:text-neutral-400 mb-4">
        {project.description}
      </p>

      <ul className="flex flex-wrap gap-x-3 gap-y-1">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="text-xs font-mono text-neutral-600 dark:text-neutral-400"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  )
}
