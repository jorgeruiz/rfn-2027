'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { prefersReducedMotion } from '@/components/motion/motion-utils'

const EXAMPLES = [
  { label: 'Pocas compras', cobro: 200000, gasto: 40000 },
  { label: 'Punto de equilibrio', cobro: 200000, gasto: 112500 },
  { label: 'Muchas compras', cobro: 200000, gasto: 160000 },
]

function pesos(n: number): string {
  return '$' + Math.round(n).toLocaleString('es-MX')
}

export function Calculator() {
  const [cobro, setCobro] = useState(200000)
  const [gasto, setGasto] = useState(60000)
  const [displayDif, setDisplayDif] = useState(8400)
  const animRef = useRef(0)
  const reduced = prefersReducedMotion()

  const saldo = 0.16 * (cobro - gasto)
  const normal = Math.max(saldo, 0)
  const siete = 0.07 * cobro
  const tope = Math.max(normal, siete, 1)
  const dif = saldo - siete

  const animateDif = useCallback(
    (from: number, to: number) => {
      if (reduced) {
        setDisplayDif(to)
        return
      }
      cancelAnimationFrame(animRef.current)
      const t0 = performance.now()
      const stepFn = (t: number) => {
        const k = Math.min(1, (t - t0) / 600)
        const s = 1 - Math.pow(1 - k, 3)
        setDisplayDif(from + (to - from) * s)
        if (k < 1) animRef.current = requestAnimationFrame(stepFn)
      }
      animRef.current = requestAnimationFrame(stepFn)
    },
    [reduced],
  )

  const handleCobro = useCallback(
    (val: number) => {
      const oldDif = 0.16 * (cobro - gasto) - 0.07 * cobro
      setCobro(val)
      const newDif = 0.16 * (val - gasto) - 0.07 * val
      animateDif(Math.abs(oldDif), Math.abs(newDif))
    },
    [cobro, gasto, animateDif],
  )

  const handleGasto = useCallback(
    (val: number) => {
      const oldDif = 0.16 * (cobro - gasto) - 0.07 * cobro
      setGasto(val)
      const newDif = 0.16 * (cobro - val) - 0.07 * cobro
      animateDif(Math.abs(oldDif), Math.abs(newDif))
    },
    [cobro, gasto, animateDif],
  )

  useEffect(() => {
    setDisplayDif(Math.abs(dif))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const parseNum = (v: string) => Math.min(Number(v.replace(/[^0-9]/g, '')) || 0, 5000000)

  const dashNormal = `${(normal / tope) * 100.6} 101`
  const dashSiete = `${(siete / tope) * 100.6} 101`

  const difNote =
    cobro === 0
      ? 'Escribe cuánto cobras'
      : Math.abs(dif) < 1
        ? 'Pagarías lo mismo con las dos'
        : dif > 0
          ? 'menos al mes con la opción del 7%'
          : 'más al mes con el 7%. Te conviene el IVA normal'

  return (
    <section
      id="calculadora"
      style={{
        background: 'var(--color-surface)',
        scrollMarginTop: 70,
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-width)',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: 'clamp(64px, 8vw, 120px) clamp(20px, 4vw, 40px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '48px 72px',
          alignItems: 'center',
        }}
      >
        {/* Left: inputs */}
        <Reveal className="calc-inputs" style={{ flex: '1 1 440px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 26 }}>
          <h2
            style={{
              margin: 0,
              fontWeight: 500,
              fontSize: 'clamp(36px, 4.6vw, 64px)',
              lineHeight: 1.02,
              letterSpacing: '-0.035em',
              textWrap: 'balance',
            }}
          >
            ¿Te conviene el IVA al 7%?
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: 20,
              color: 'var(--color-text-muted)',
              maxWidth: 480,
            }}
          >
            En 2027, si estás en RESICO, puedes elegir pagarle al SAT el 7% de lo que cobras, sin
            restar el IVA de tus gastos. Mueve los números.
          </p>

          {/* Example buttons */}
          <div
            role="group"
            aria-label="Ejemplos"
            style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}
          >
            {EXAMPLES.map((ex) => {
              const active = ex.cobro === cobro && ex.gasto === gasto
              return (
                <button
                  key={ex.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    const oldDif = 0.16 * (cobro - gasto) - 0.07 * cobro
                    setCobro(ex.cobro)
                    setGasto(ex.gasto)
                    const newDif = 0.16 * (ex.cobro - ex.gasto) - 0.07 * ex.cobro
                    animateDif(Math.abs(oldDif), Math.abs(newDif))
                  }}
                  style={{
                    font: 'inherit',
                    fontSize: 17,
                    fontWeight: 500,
                    minHeight: 46,
                    padding: '0 20px',
                    borderRadius: 23,
                    border: '2px solid var(--color-text)',
                    cursor: 'pointer',
                    background: active ? 'var(--color-text)' : 'transparent',
                    color: active ? 'var(--color-bg)' : 'var(--color-text)',
                    transition: 'background 0.3s, color 0.3s',
                  }}
                >
                  {ex.label}
                </button>
              )
            })}
          </div>

          {/* Cobro input */}
          <div>
            <label htmlFor="calc-cobro" style={{ fontWeight: 500 }}>
              Lo que cobras al mes, sin IVA
            </label>
            <input
              id="calc-cobro"
              type="text"
              inputMode="numeric"
              value={pesos(cobro)}
              onChange={(e) => handleCobro(parseNum(e.target.value))}
              style={{
                display: 'block',
                font: 'inherit',
                fontWeight: 500,
                fontSize: 38,
                letterSpacing: '-0.02em',
                height: 62,
                boxSizing: 'border-box',
                width: '100%',
                padding: 0,
                border: 0,
                borderBottom: '2px solid var(--color-text)',
                borderRadius: 0,
                background: 'transparent',
                color: 'var(--color-text)',
              }}
            />
            <input
              type="range"
              aria-label="Ajustar lo que cobras al mes"
              min={0}
              max={1000000}
              step={5000}
              value={cobro}
              onChange={(e) => handleCobro(Number(e.target.value))}
              style={{ width: '100%', height: 36, margin: '4px 0 0' }}
            />
          </div>

          {/* Gasto input */}
          <div>
            <label htmlFor="calc-gasto" style={{ fontWeight: 500 }}>
              Tus gastos del mes con IVA, sin IVA
            </label>
            <input
              id="calc-gasto"
              type="text"
              inputMode="numeric"
              value={pesos(gasto)}
              onChange={(e) => handleGasto(parseNum(e.target.value))}
              style={{
                display: 'block',
                font: 'inherit',
                fontWeight: 500,
                fontSize: 38,
                letterSpacing: '-0.02em',
                height: 62,
                boxSizing: 'border-box',
                width: '100%',
                padding: 0,
                border: 0,
                borderBottom: '2px solid var(--color-text)',
                borderRadius: 0,
                background: 'transparent',
                color: 'var(--color-text)',
              }}
            />
            <input
              type="range"
              aria-label="Ajustar tus gastos del mes"
              min={0}
              max={1000000}
              step={5000}
              value={gasto}
              onChange={(e) => handleGasto(Number(e.target.value))}
              style={{ width: '100%', height: 36, margin: '4px 0 0' }}
            />
          </div>
        </Reveal>

        {/* Right: ring chart */}
        <Reveal
          style={{
            flex: '1 1 440px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            alignItems: 'center',
          }}
        >
          <div style={{ position: 'relative', width: '100%', maxWidth: 560, aspectRatio: '1' }}>
            <svg
              aria-hidden="true"
              viewBox="0 0 560 560"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              fill="none"
            >
              <circle cx="280" cy="280" r="254" stroke="#E1E1E4" strokeWidth="40" />
              <circle cx="280" cy="280" r="202" stroke="#E1E1E4" strokeWidth="40" />
              <circle
                cx="280"
                cy="280"
                r="254"
                pathLength={100}
                stroke="var(--color-text)"
                strokeWidth="40"
                strokeDasharray={dashNormal}
                transform="rotate(-90 280 280)"
                style={{
                  transition: 'stroke-dasharray 0.8s cubic-bezier(.16,1,.3,1)',
                }}
              />
              <circle
                cx="280"
                cy="280"
                r="202"
                pathLength={100}
                stroke="var(--color-primary)"
                strokeWidth="40"
                strokeDasharray={dashSiete}
                transform="rotate(-90 280 280)"
                style={{
                  transition: 'stroke-dasharray 0.8s cubic-bezier(.16,1,.3,1)',
                }}
              />
            </svg>
            <div
              aria-live="polite"
              style={{
                position: 'absolute',
                inset: '20%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 6,
              }}
            >
              <strong
                style={{
                  fontWeight: 600,
                  fontSize: 'clamp(38px, 4.6vw, 64px)',
                  lineHeight: 1,
                  letterSpacing: '-0.04em',
                }}
              >
                {pesos(displayDif)}
              </strong>
              <span
                style={{
                  fontSize: 'clamp(16px, 1.5vw, 20px)',
                  lineHeight: 1.3,
                  maxWidth: 210,
                }}
              >
                {difNote}
              </span>
            </div>
          </div>

          {/* Legend */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px 36px',
              fontSize: 19,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: 'var(--color-text)',
                }}
              />
              IVA normal{' '}
              <strong style={{ fontWeight: 600 }}>
                {saldo < 0 ? pesos(-saldo) + ' a favor' : pesos(normal)}
              </strong>
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: 'var(--color-primary)',
                }}
              />
              Opción 7%{' '}
              <strong style={{ fontWeight: 600 }}>{pesos(siete)}</strong>
            </span>
          </div>
          <p
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.5,
              color: 'var(--color-text-muted)',
              textAlign: 'center',
              maxWidth: 460,
            }}
          >
            Estimación con tasa de 16% y sin retenciones. A tu cliente le sigues cobrando el IVA
            normal.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
