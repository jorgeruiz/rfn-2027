'use client'

import type React from 'react'
import { useEffect, useRef, useState } from 'react'
import { useAlScroll } from '@/components/efectos/Escena'

const DATOS = [
  {
    dia: '1 enero',
    ang: 1,
    titulo: 'Arranca la opción de IVA al 7%',
    texto: 'Para personas físicas y morales en RESICO.',
    fecha: [1, 1],
    vencido: 'Ya vigente',
  },
  {
    dia: '+30 días',
    ang: 30,
    titulo: 'Aviso para elegir el 7%',
    texto: 'Dentro de los 30 días siguientes a tu primer cobro del año.',
    fecha: null,
    vencido: '',
  },
  {
    dia: '31 marzo',
    ang: 88,
    titulo: 'Anual de personas morales',
    texto: 'Con los resultados de 2026.',
    fecha: [3, 31],
    vencido: 'Ya venció',
  },
  {
    dia: '30 abril',
    ang: 118,
    titulo: 'Anual de personas físicas',
    texto: 'Aplica según tu régimen.',
    fecha: [4, 30],
    vencido: 'Ya venció',
  },
  {
    dia: '31 dic',
    ang: 358,
    titulo: 'Cierra el programa para ponerte al día',
    texto: 'Adeudos de 2025 o antes, sin multas ni recargos si cumples los requisitos.',
    fecha: [12, 31],
    vencido: 'Ya venció',
  },
] as const

const DIA = 864e5

function hoyEnMonterrey(): number {
  const [a, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Monterrey' })
    .format(new Date())
    .split('-')
    .map(Number)
  return Date.UTC(a, m - 1, d)
}

function cuentaRegresiva([mes, dia]: readonly [number, number], vencido: string, hoy: number | null): string {
  if (hoy === null) return ''
  const n = Math.round((Date.UTC(2027, mes - 1, dia) - hoy) / DIA)
  if (n > 1) return `Faltan ${n} días`
  if (n === 1) return 'Falta 1 día'
  return n === 0 ? 'Es hoy' : vencido
}

export function FiscalRadar() {
  const [fecha, setFecha] = useState(2)
  const [hoy, setHoy] = useState<number | null>(null)
  const seccion = useRef<HTMLElement>(null)
  const tocado = useRef(false)

  // La fecha se calcula en el navegador (hora de Monterrey) para que no se congele en el build
  useEffect(() => {
    const id = requestAnimationFrame(() => setHoy(hoyEnMonterrey()))
    return () => cancelAnimationFrame(id)
  }, [])

  useAlScroll(({ movimiento, alto }) => {
    if (!movimiento || tocado.current || !seccion.current) return
    const p = (alto * 0.45 - seccion.current.getBoundingClientRect().top) / (alto * 0.7)
    setFecha(Math.min(4, Math.max(0, Math.floor(p * 5))))
  })

  const datos = DATOS.map((d) => ({
    ...d,
    falta: d.fecha ? cuentaRegresiva(d.fecha, d.vencido, hoy) : 'Según tu cobro',
  }))
  const activa = datos[fecha]
  const dashRadar = `${activa.ang} 360`
  const giroMano = `rotate(${activa.ang}deg)`
  const fechas = datos.map((d, i) => ({
    ...d,
    si: i === fecha,
    tinta: i === fecha ? 'var(--color-primary-on-ink)' : 'var(--color-on-ink)',
    alto: i === fecha ? '1fr' : '0fr',
    ver: () => {
      tocado.current = true
      setFecha(i)
    },
  }))

  return (
    <div style={{ background: 'var(--color-surface)' }}>
      <section
        ref={seccion}
        id="radar"
        data-s="1.15"
        data-radar="1"
        className="inunda"
        style={
          {
            '--cx': '28%',
            background: 'var(--color-ink)',
            color: 'var(--color-on-ink)',
            scrollMarginTop: 60,
          } as React.CSSProperties
        }
      >
        <div
          style={{
            maxWidth: 1296,
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: 'clamp(72px, 9vw, 130px) clamp(20px, 4vw, 40px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '48px 80px',
            alignItems: 'center',
          }}
        >
          <div style={{ flex: '1 1 440px', minWidth: 0, position: 'relative', aspectRatio: 1, maxWidth: 600 }}>
            <svg
              aria-hidden="true"
              viewBox="0 0 600 600"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              fill="none"
            >
              <circle cx="300" cy="300" r="238" stroke="var(--color-ring-ink)" strokeWidth={14}></circle>
              <circle cx="300" cy="300" r="206" stroke="var(--color-ring-ink-inner)" strokeWidth={3}></circle>
              <circle
                className="anillo"
                cx="300"
                cy="300"
                r="238"
                pathLength={360}
                stroke="var(--color-primary)"
                strokeWidth={14}
                strokeDasharray={dashRadar}
                transform="rotate(-90 300 300)"
              ></circle>
              <g fill="var(--color-on-ink-muted)" fontSize="19" fontWeight="500" textAnchor="middle" stroke="none">
                <text x="373" y="33">
                  ENE
                </text>
                <text x="498" y="109">
                  FEB
                </text>
                <text x="572" y="234">
                  MAR
                </text>
                <text x="572" y="380">
                  ABR
                </text>
                <text x="498" y="505">
                  MAY
                </text>
                <text x="373" y="580">
                  JUN
                </text>
                <text x="227" y="580">
                  JUL
                </text>
                <text x="102" y="505">
                  AGO
                </text>
                <text x="28" y="380">
                  SEP
                </text>
                <text x="28" y="234">
                  OCT
                </text>
                <text x="102" y="109">
                  NOV
                </text>
                <text x="227" y="33">
                  DIC
                </text>
              </g>
              <g className="mano" style={{ transformOrigin: '300px 300px', transform: giroMano }}>
                <circle
                  cx="300"
                  cy="62"
                  r="19"
                  fill="var(--color-bg)"
                  stroke="var(--color-primary)"
                  strokeWidth={9}
                ></circle>
              </g>
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: '20%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 10,
              }}
            >
              <strong
                style={{
                  fontWeight: 600,
                  fontSize: 'clamp(40px, 5vw, 68px)',
                  lineHeight: 0.95,
                  letterSpacing: '-0.04em',
                }}
              >
                {activa.dia}
              </strong>
              <span
                style={{ fontSize: 'clamp(18px, 1.7vw, 22px)', fontWeight: 500, color: 'var(--color-primary-on-ink)' }}
              >
                {activa.falta}
              </span>
            </div>
          </div>
          <div style={{ flex: '1 1 440px', minWidth: 0 }}>
            <h2
              style={{
                margin: '0 0 12px',
                fontWeight: 500,
                fontSize: 'clamp(36px, 4.6vw, 64px)',
                lineHeight: 1.02,
                letterSpacing: '-0.035em',
                textWrap: 'balance',
              }}
            >
              Tu año fiscal, vigilado.
            </h2>
            <p style={{ margin: '0 0 28px', fontSize: 20, color: 'var(--color-on-ink-muted)' }}>
              Las fechas de 2027 que revisamos por ti.
            </p>
            <div style={{ borderTop: '2px solid var(--color-bg)' }}>
              {fechas.map((x) => (
                <div key={x.titulo} style={{ borderBottom: '1px solid var(--color-text-muted)' }}>
                  <button
                    type="button"
                    onClick={x.ver}
                    onMouseEnter={x.ver}
                    onFocus={x.ver}
                    aria-expanded={x.si}
                    style={{
                      font: 'inherit',
                      width: '100%',
                      textAlign: 'left',
                      border: 0,
                      background: 'transparent',
                      cursor: 'pointer',
                      padding: '16px 0 0',
                      minHeight: 60,
                      fontWeight: 500,
                      fontSize: 23,
                      lineHeight: 1.25,
                      transition: 'color 0.3s',
                      color: x.tinta,
                    }}
                  >
                    {x.titulo}
                  </button>
                  <div className="det" style={{ gridTemplateRows: x.alto }}>
                    <p
                      style={{
                        margin: 0,
                        overflow: 'hidden',
                        minHeight: 0,
                        fontSize: 18,
                        color: 'var(--color-on-ink-muted)',
                      }}
                    >
                      {x.texto}
                    </p>
                  </div>
                  <div style={{ height: 16 }}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
