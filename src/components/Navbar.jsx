import { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

const navLinks = [
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Stack', href: '#habilidades' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > 24)
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`relative mx-auto flex h-14 max-w-7xl items-center justify-between overflow-hidden rounded-full px-5 transition-colors duration-300 ${
          scrolled ? 'border border-ink/10 bg-night/75 backdrop-blur-xl' : 'border border-transparent'
        }`}
      >
        <a href="#inicio" className="text-xl font-extrabold tracking-tight" aria-label="Manuel Rodas, ir al inicio">
          MR<span className="text-coral">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-ink/75 transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contacto"
          className="press bg-sunset hidden rounded-full px-5 py-2 font-semibold text-night md:inline-block"
        >
          Contacto
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-full text-xl md:hidden"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>

        {/* Barra de progreso de lectura */}
        <span
          className="bg-sunset absolute bottom-0 left-0 h-[2px] w-full origin-left"
          style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
          aria-hidden="true"
        />
      </div>

      {open && (
        <nav
          className="mx-auto mt-2 max-w-7xl rounded-3xl border border-ink/10 bg-night/95 p-3 backdrop-blur-xl md:hidden"
          aria-label="Menú móvil"
        >
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-lg text-ink/85 hover:bg-ink/5"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
