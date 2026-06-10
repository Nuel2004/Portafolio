import { socialLinks } from '../data/social';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <a
            href="#"
            className="font-display text-2xl font-bold bg-gradient-to-r from-brand-500 to-brand-400 bg-clip-text text-transparent"
            aria-label="Volver arriba"
          >
            N.
          </a>

          <div className="flex items-center gap-5">
            {socialLinks.map(({ name, url, icon: Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="text-xl text-neutral-600 dark:text-neutral-400 transition-colors hover:text-brand-500 dark:hover:text-brand-400"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-neutral-600 dark:text-neutral-400 sm:text-left">
          © 2026 Manuel Rodas (Nuel2004) — Diseñado y desarrollado con React y
          Tailwind CSS.{' '}
          <a
            href="https://github.com/Nuel2004/Portafolio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-brand-500 dark:hover:text-brand-400"
          >
            Código fuente
          </a>
        </p>
      </div>
    </footer>
  );
}
