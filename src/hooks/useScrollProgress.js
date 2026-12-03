import { useEffect } from 'react'

/**
 * Llama a `onProgress(p)` en cada frame de scroll con el avance (0–1) del
 * elemento por la pantalla. Escribe estilos fuera del ciclo de render de React.
 * `start` y `end` son posiciones del borde superior del elemento,
 * en fracciones de la altura de la ventana.
 */
export default function useScrollProgress(ref, onProgress, { start = 0.85, end = 0.25 } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let frame = 0

    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const from = vh * start
      const to = vh * end - rect.height + vh * 0.35
      const p = (from - rect.top) / (from - to)
      onProgress(Math.min(1, Math.max(0, p)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, start, end])
}
