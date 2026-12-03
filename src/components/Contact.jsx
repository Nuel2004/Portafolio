import { useState } from 'react'
import { FiCheck, FiCopy, FiGithub } from 'react-icons/fi'
import { email, githubUrl } from '../data/social'
import Reveal from './ui/Reveal'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <section id="contacto" className="relative isolate scroll-mt-20 overflow-hidden py-32 sm:py-44">
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-[80%] opacity-60 blur-[100px]"
        style={{
          background:
            'radial-gradient(50% 60% at 30% 100%, #7b5cff, transparent), radial-gradient(45% 55% at 75% 100%, #ff7a45, transparent)',
        }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="text-sunset hero-name inline-block text-[clamp(3.5rem,13vw,11rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
            ¿Hablamos?
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-8 max-w-xl text-xl text-ink/85 sm:text-2xl">
            Busco mi siguiente reto como desarrollador web. Si tienes una oferta o
            un proyecto en mente, escríbeme.
          </p>
        </Reveal>

        <Reveal delay={220} className="mt-12 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${email}?subject=Contacto%20desde%20el%20portafolio`}
            className="press bg-sunset rounded-full px-8 py-4 text-lg font-semibold text-night sm:text-xl"
          >
            {email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="press inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-4 text-lg text-ink transition-colors hover:border-ink/60"
          >
            {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            <span aria-live="polite">{copied ? 'Email copiado' : 'Copiar email'}</span>
          </button>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="press inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-4 text-lg text-ink transition-colors hover:border-ink/60"
          >
            <FiGithub aria-hidden="true" />
            GitHub
          </a>
        </Reveal>
      </div>
    </section>
  )
}
