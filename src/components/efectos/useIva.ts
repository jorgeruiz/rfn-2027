'use client'

import { useEffect, useRef, useState, type ChangeEvent } from 'react'

const EJEMPLOS: [string, number, number][] = [
  ['Pocas compras', 200000, 40000],
  ['Punto de equilibrio', 200000, 112500],
  ['Muchas compras', 200000, 160000],
]

const pesos = (n: number) => '$' + Math.round(n).toLocaleString('es-MX')
const numero = (e: ChangeEvent<HTMLInputElement>) => Math.min(Number(e.target.value.replace(/[^0-9]/g, '')) || 0, 5000000)

/** Calculadora: IVA normal (16% de cobros menos gastos) contra la opcion del 7% de los cobros. */
export function useIva() {
  const [{ cobro, gasto }, setDatos] = useState({ cobro: 200000, gasto: 60000 })
  const [ver, setVer] = useState(8400)
  const cuadro = useRef(0)

  useEffect(() => () => cancelAnimationFrame(cuadro.current), [])

  const cambia = (c: number, g: number) => {
    setDatos({ cobro: c, gasto: g })
    const meta = Math.abs(0.16 * (c - g) - 0.07 * c)
    cancelAnimationFrame(cuadro.current)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVer(meta)
      return
    }
    const desde = ver
    let t0 = 0
    const paso = (t: number) => {
      if (!t0) t0 = t
      const k = Math.min(1, Math.max(0, (t - t0) / 600))
      setVer(desde + (meta - desde) * (1 - Math.pow(1 - k, 3)))
      if (k < 1) cuadro.current = requestAnimationFrame(paso)
    }
    cuadro.current = requestAnimationFrame(paso)
  }

  const saldo = 0.16 * (cobro - gasto)
  const normal = Math.max(saldo, 0)
  const siete = 0.07 * cobro
  const tope = Math.max(normal, siete, 1)
  const dif = saldo - siete
  const ratio = cobro > 0 ? gasto / cobro : 0

  let difNota = 'más al mes con el 7%. Te conviene el IVA normal'
  if (cobro === 0) difNota = 'Escribe cuánto cobras'
  else if (Math.abs(dif) < 1) difNota = 'Pagarías lo mismo con las dos'
  else if (dif > 0) difNota = 'menos al mes con la opción del 7%'

  return {
    cobro,
    gasto,
    ratio,
    ratioTxt: Math.round(ratio * 100) + '%',
    cobroTxt: pesos(cobro),
    gastoTxt: pesos(gasto),
    ponCobro: (e: ChangeEvent<HTMLInputElement>) => cambia(numero(e), gasto),
    ponGasto: (e: ChangeEvent<HTMLInputElement>) => cambia(cobro, numero(e)),
    normalTxt: saldo < 0 ? pesos(-saldo) + ' a favor' : pesos(normal),
    sieteTxt: pesos(siete),
    dashNormal: `${(normal / tope) * 100.6} 101`,
    dashSiete: `${(siete / tope) * 100.6} 101`,
    difTxt: pesos(ver),
    difNota,
    ejemplos: EJEMPLOS.map(([texto, c, g]) => {
      const si = c === cobro && g === gasto
      return {
        texto,
        si,
        fondo: si ? 'var(--color-ink)' : 'transparent',
        tinta: si ? 'var(--color-on-ink)' : 'var(--color-text)',
        usar: () => cambia(c, g),
      }
    }),
  }
}
