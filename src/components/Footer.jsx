export default function Footer() {
  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-mist sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© 2026 Manuel Rodas Pinilla. Hecho en Montijo con React y Tailwind CSS.</p>
        <a
          href="https://github.com/Nuel2004/Portafolio"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink"
        >
          Código de esta web
        </a>
      </div>
    </footer>
  )
}
