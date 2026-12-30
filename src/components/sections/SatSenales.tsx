'use client'

import type React from 'react'
import { useState } from 'react'

const TEXTOS = [
  'Debo declaraciones',
  'Impuestos de 2025 o antes',
  'Me llegó un aviso del SAT',
  'Mi sello está restringido',
  'No sé cómo estoy',
]

export function SatSenales() {
  const [marcas, setMarcas] = useState<boolean[]>(() => TEXTOS.map(() => false))
  const cuantas = marcas.filter(Boolean).length

  let mensaje = 'señales marcadas'
  if (marcas[3]) mensaje = 'Empieza por el sello: mientras esté restringido no puedes facturar.'
  else if (cuantas === 1 && marcas[4]) mensaje = 'Empezamos por ahí: revisar cómo estás ante el SAT.'
  else if (cuantas === 1) mensaje = 'señal. Buen momento para revisarla.'
  else if (cuantas > 1) mensaje = 'señales. Conviene revisarlas juntas en una misma cita.'

  const senales = TEXTOS.map((texto, i) => ({
    texto,
    si: marcas[i],
    fondo: marcas[i] ? 'var(--color-primary)' : 'transparent',
    borde: marcas[i] ? 'var(--color-primary)' : 'var(--color-on-ink)',
    tinta: marcas[i] ? 'var(--color-on-primary)' : 'var(--color-on-ink)',
    marcar: () => setMarcas((m) => m.map((v, k) => (k === i ? !v : v))),
  }))
  const [t0, t1, t2, t3, t4] = marcas.map((si) => ({
    color: si ? 'var(--color-primary)' : 'var(--color-ring-ink)',
    ancho: si ? 54 : 26,
  }))

  return (
    <section id="inicio" style={{ background: 'var(--color-ink)', color: 'var(--color-on-ink)' }}>
      <div
        style={{
          maxWidth: 1296,
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: 'clamp(36px, 4vw, 60px) clamp(20px, 4vw, 40px) clamp(56px, 7vw, 100px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '44px 64px',
          alignItems: 'center',
        }}
      >
        <div style={{ flex: '1.15 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <h1
            className="sube"
            style={{
              margin: 0,
              fontWeight: 500,
              fontSize: 'clamp(46px, 6vw, 84px)',
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
              textWrap: 'balance',
            }}
          >
            Ponte al día con el SAT.
          </h1>
          <p
            className="sube"
            style={{ margin: 0, fontSize: 21, lineHeight: 1.45, maxWidth: 520, animationDelay: '0.12s' }}
          >
            ¿Tienes impuestos pendientes de 2025 o de años anteriores? Durante 2027 puedes regularizarte sin multas ni
            recargos, si cumples los requisitos.
          </p>
          <div className="sube" style={{ animationDelay: '0.22s' }}>
            <p
              id="marca"
              style={{ margin: '0 0 14px', fontWeight: 600, fontSize: 19, color: 'var(--color-primary-on-ink)' }}
            >
              Marca lo que te está pasando
            </p>
            <div role="group" aria-labelledby="marca" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {senales.map((s) => (
                <button
                  key={s.texto}
                  type="button"
                  className="bt"
                  data-h="1"
                  aria-pressed={s.si}
                  onClick={s.marcar}
                  style={
                    {
                      '--t': 'var(--color-text)',
                      font: 'inherit',
                      fontSize: 18,
                      fontWeight: 500,
                      lineHeight: 1.25,
                      minHeight: 50,
                      padding: '10px 20px',
                      borderRadius: 25,
                      border: `2px solid ${s.borde}`,
                      cursor: 'pointer',
                      textAlign: 'left',
                      background: s.fondo,
                      color: s.tinta,
                    } as React.CSSProperties
                  }
                >
                  {s.texto}
                </button>
              ))}
            </div>
          </div>
          <div className="sube" style={{ animationDelay: '0.32s' }}>
            <a
              className="bt"
              data-h="1"
              href="#agenda"
              style={
                {
                  '--f': 'var(--color-bg)',
                  '--t': 'var(--color-text)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 62,
                  boxSizing: 'border-box',
                  padding: '0 34px',
                  borderRadius: 31,
                  background: 'var(--color-primary)',
                  color: 'var(--color-text)',
                  fontWeight: 600,
                  fontSize: 20,
                  textDecoration: 'none',
                } as React.CSSProperties
              }
            >
              Agenda tu revisión fiscal
            </a>
          </div>
        </div>
        <div
          className="abre"
          style={{ flex: '1 1 400px', minWidth: 0, position: 'relative', aspectRatio: 1, maxWidth: 540 }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 600 600"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
            fill="none"
          >
            <circle cx="300" cy="300" r="292" stroke="var(--color-ring-ink-outer)" strokeWidth={8}></circle>
            <g className="giro" style={{ transformOrigin: '300px 300px' }}>
              <circle
                cx="300"
                cy="300"
                r="292"
                pathLength={100}
                stroke="var(--color-bg)"
                strokeWidth={8}
                strokeDasharray="14 86"
              ></circle>
            </g>
            <circle
              className="tramo"
              cx="300"
              cy="300"
              r="240"
              pathLength={100}
              stroke={t0.color}
              strokeWidth={t0.ancho}
              strokeDasharray="17 83"
              transform="rotate(-85 300 300)"
            ></circle>
            <circle
              className="tramo"
              cx="300"
              cy="300"
              r="240"
              pathLength={100}
              stroke={t1.color}
              strokeWidth={t1.ancho}
              strokeDasharray="17 83"
              transform="rotate(-13 300 300)"
            ></circle>
            <circle
              className="tramo"
              cx="300"
              cy="300"
              r="240"
              pathLength={100}
              stroke={t2.color}
              strokeWidth={t2.ancho}
              strokeDasharray="17 83"
              transform="rotate(59 300 300)"
            ></circle>
            <circle
              className="tramo"
              cx="300"
              cy="300"
              r="240"
              pathLength={100}
              stroke={t3.color}
              strokeWidth={t3.ancho}
              strokeDasharray="17 83"
              transform="rotate(131 300 300)"
            ></circle>
            <circle
              className="tramo"
              cx="300"
              cy="300"
              r="240"
              pathLength={100}
              stroke={t4.color}
              strokeWidth={t4.ancho}
              strokeDasharray="17 83"
              transform="rotate(203 300 300)"
            ></circle>
          </svg>
          <div
            aria-live="polite"
            style={{
              position: 'absolute',
              inset: '21%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 8,
            }}
          >
            <strong
              style={{
                fontWeight: 600,
                fontSize: 'clamp(60px, 8vw, 112px)',
                lineHeight: 0.9,
                letterSpacing: '-0.05em',
              }}
            >
              {cuantas}
            </strong>
            <span style={{ fontSize: 'clamp(16px, 1.45vw, 20px)', lineHeight: 1.32, maxWidth: 250 }}>{mensaje}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
