'use client'

import { useEffect, useRef } from 'react'

/**
 * Movimiento del prototipo aprobado. Envuelve cada pagina y escribe:
 *   data-mov="1"  en la raiz, solo con scroll y sin movimiento reducido
 *   --pg          avance de la pagina 0..1
 *   --p           avance de cada [data-s] 0..1
 *   data-on       en cada [data-in] al entrar en pantalla
 *   --mx, --my    posicion del cursor dentro de cada [data-h]
 * Los estilos que lo usan estan en globals.css.
 */

export interface MedidaScroll {
  movimiento: boolean
  alto: number
}

const EVENTO = 'escena:mide'
const acota = (n: number) => Math.min(1, Math.max(0, n))

function mide(raiz: HTMLElement, reducido: boolean) {
  const alto = window.innerHeight
  const caja = raiz.getBoundingClientRect()
  const movimiento = !reducido && caja.height > alto * 1.4

  raiz.setAttribute('data-mov', movimiento ? '1' : '0')
  raiz.style.setProperty('--pg', String(movimiento ? acota(-caja.top / (caja.height - alto)) : 0))

  raiz.querySelectorAll<HTMLElement>('[data-s]').forEach((n) => {
    const p = movimiento ? acota((alto - n.getBoundingClientRect().top) / (alto * Number(n.dataset.s))) : 1
    n.style.setProperty('--p', String(p))
  })
  raiz.querySelectorAll('[data-in]').forEach((n) => {
    if (n.getBoundingClientRect().top < alto * 0.88) n.setAttribute('data-on', '1')
  })
  raiz.querySelectorAll('[data-frase]').forEach((f) => {
    const p = (alto * 0.72 - f.getBoundingClientRect().top) / (alto * 0.62)
    const partes = f.querySelectorAll<HTMLElement>('[data-w]')
    partes.forEach((n, i) => {
      n.style.opacity = !movimiento || p * partes.length > i ? '1' : '0.18'
    })
  })

  window.dispatchEvent(new CustomEvent<MedidaScroll>(EVENTO, { detail: { movimiento, alto } }))
}

export function Escena({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const raiz = ref.current
    if (!raiz) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cuadro = 0
    const pide = () => {
      if (!cuadro) {
        cuadro = requestAnimationFrame(() => {
          cuadro = 0
          mide(raiz, mq.matches)
        })
      }
    }
    const puntero = (e: PointerEvent) => {
      const t = (e.target as Element).closest<HTMLElement>('[data-h]')
      if (t) {
        const r = t.getBoundingClientRect()
        t.style.setProperty('--mx', `${e.clientX - r.left}px`)
        t.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
      if (mq.matches || e.pointerType === 'touch') return
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      raiz.querySelectorAll<HTMLElement>('[data-par]').forEach((n) => {
        const k = Number(n.dataset.par)
        n.style.transition = 'transform 0.8s var(--easing)'
        n.style.transform = `translate(${x * k}px, ${y * k}px)`
      })
    }

    pide()
    const espera = setTimeout(pide, 600)
    window.addEventListener('scroll', pide, { passive: true })
    window.addEventListener('resize', pide)
    mq.addEventListener('change', pide)
    raiz.addEventListener('pointermove', puntero)
    return () => {
      clearTimeout(espera)
      cancelAnimationFrame(cuadro)
      window.removeEventListener('scroll', pide)
      window.removeEventListener('resize', pide)
      mq.removeEventListener('change', pide)
      raiz.removeEventListener('pointermove', puntero)
    }
  }, [])

  return (
    <div ref={ref} data-mov="0" style={{ overflowX: 'clip', fontSize: 19, lineHeight: 1.5 }}>
      {children}
    </div>
  )
}

/** Corre con cada medicion de scroll de la Escena. */
export function useAlScroll(fn: (m: MedidaScroll) => void) {
  const actual = useRef(fn)
  useEffect(() => {
    actual.current = fn
  })
  useEffect(() => {
    const oye = (e: Event) => actual.current((e as CustomEvent<MedidaScroll>).detail)
    window.addEventListener(EVENTO, oye)
    return () => window.removeEventListener(EVENTO, oye)
  }, [])
}
