import { FiMail } from 'react-icons/fi';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import { email, socialLinks } from '../data/social';

export default function Contact() {
  return (
    <section id="contacto" className="scroll-mt-24 py-24">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeading eyebrow="Contacto" title="¿Hablamos?" align="center">
            ¿Tienes una idea, una oferta o simplemente quieres saludar? Escríbeme
            y te responderé lo antes posible.
          </SectionHeading>
        </Reveal>

        <Reveal delay={150}>
          <div className="max-w-xl mx-auto mt-12 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-8 sm:p-10 text-center shadow-sm">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-500 to-brand-400 px-8 py-4 font-display font-semibold text-neutral-950 shadow-lg shadow-brand-500/20 transition-transform duration-300 hover:scale-105"
            >
              <FiMail className="text-xl" aria-hidden="true" />
              Envíame un email
            </a>

            <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400 select-all">
              {email}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-neutral-200 dark:border-neutral-800 pt-6">
              {socialLinks.map(({ name, url, icon: Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 transition-colors hover:text-brand-500 dark:hover:text-brand-400"
                >
                  <Icon className="text-lg" aria-hidden="true" />
                  {name}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
