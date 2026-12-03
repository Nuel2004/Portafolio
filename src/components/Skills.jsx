import { skillGroups } from '../data/skills'

const all = skillGroups.flatMap((g) => g.skills)
const half = Math.ceil(all.length / 2)
const rows = [all.slice(0, half), all.slice(half)]

function Row({ items, reverse }) {
  // La lista se duplica para que el bucle sea continuo
  const loop = [...items, ...items, ...items, ...items]
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <ul className={`marquee-track flex w-max gap-4 ${reverse ? 'reverse' : ''}`}>
        {loop.map(({ name, icon: Icon }, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length ? 'true' : undefined}
            className="flex items-center gap-3 rounded-full border border-ink/12 bg-night-2/70 px-6 py-3.5 text-lg whitespace-nowrap sm:text-xl"
          >
            <Icon className="text-2xl text-saffron" aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="habilidades" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto mb-14 max-w-7xl px-5 sm:px-8">
        <h2 className="text-[clamp(2.5rem,7vw,6rem)] font-extrabold leading-none tracking-[-0.04em]">
          Con qué trabajo
        </h2>
        <p className="mt-5 max-w-xl text-lg text-mist">
          Frontend con React y TypeScript, backend con Java y Laravel, y Figma
          para diseñar antes de programar.
        </p>
      </div>
      <div className="space-y-4">
        <Row items={rows[0]} />
        <Row items={rows[1]} reverse />
      </div>
    </section>
  )
}
