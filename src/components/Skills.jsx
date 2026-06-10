import SectionHeading from './ui/SectionHeading'
import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <section id="habilidades" className="scroll-mt-24 py-24">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading eyebrow="Habilidades" title="Mi stack tecnológico" />

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 transition-all hover:border-brand-500/50 hover:-translate-y-1"
            >
              <h3 className="font-display text-lg font-semibold mb-4">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const Icon = skill.icon
                  return (
                    <li
                      key={skill.name}
                      className="group inline-flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 px-3 py-1.5 text-sm text-neutral-600 dark:text-neutral-400"
                    >
                      <Icon
                        className="text-base transition-colors group-hover:text-brand-500"
                        aria-hidden="true"
                      />
                      <span>{skill.name}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
