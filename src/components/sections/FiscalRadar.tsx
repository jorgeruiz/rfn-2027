'use client'

import { useState, useRef, useEffect } from 'react'
import { prefersReducedMotion } from '@/components/motion/motion-utils'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface FechaFiscal {
  dia: string
  ang: number
  titulo: string
  texto: string
  falta: string
}

const FECHAS_BASE: Omit<FechaFiscal, 'falta'>[] = [
  { dia: '1 enero', ang: 1, titulo: 'Arranca la opción de IVA al 7%', texto: 'Para personas físicas y morales en RESICO.' },
  { dia: '+30 días', ang: 30, titulo: 'Aviso para elegir el 7%', texto: 'Dentro de los 30 días siguientes a tu primer cobro del año.' },
  { dia: '31 marzo', ang: 88, titulo: 'Anual de personas morales', texto: 'Con los resultados de 2026.' },
  { dia: '30 abril', ang: 118, titulo: 'Anual de personas físicas', texto: 'Aplica según tu régimen.' },
  { dia: '31 dic', ang: 358, titulo: 'Cierra el programa para ponerte al día', texto: 'Adeudos de 2025 o antes, sin multas ni recargos si cumples los requisitos.' },
]

const FALTA_TARGETS: [number, number, string][] = [
  [1, 1, 'Ya vigente'],
  [0, 0, 'Según tu cobro'],
  [3, 31, 'Ya venció'],
  [4, 30, 'Ya venció'],
  [12, 31, 'Ya venció'],
]

function computeFaltas(): string[] {
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  return FALTA_TARGETS.map(([m, d, ya]) => {
    if (m === 0) return ya
    const target = new Date(2027, m - 1, d)
    const diff = Math.round((target.getTime() - hoy.getTime()) / 864e5)
    if (diff > 1) return `Faltan ${diff} días`
    if (diff === 1) return 'Falta 1 día'
    if (diff === 0) return 'Es hoy'
    return ya
  })
}

const MONTHS = [
  { label: 'ENE', x: 373, y: 33 },
  { label: 'FEB', x: 498, y: 109 },
  { label: 'MAR', x: 572, y: 234 },
  { label: 'ABR', x: 572, y: 380 },
  { label: 'MAY', x: 498, y: 505 },
  { label: 'JUN', x: 373, y: 580 },
  { label: 'JUL', x: 227, y: 580 },
  { label: 'AGO', x: 102, y: 505 },
  { label: 'SEP', x: 28, y: 380 },
  { label: 'OCT', x: 28, y: 234 },
  { label: 'NOV', x: 102, y: 109 },
  { label: 'DIC', x: 227, y: 33 },
]

export function FiscalRadar() {
  const [faltas, setFaltas] = useState<string[]>(FALTA_TARGETS.map(([,, ya]) => ya))
  const [active, setActive] = useState(2)

  useEffect(() => {
    setFaltas(computeFaltas())
  }, [])

  const fechas: FechaFiscal[] = FECHAS_BASE.map((f, i) => ({ ...f, falta: faltas[i] }))
  const [clipProgress, setClipProgress] = useState(1)
  const [touched, setTouched] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (reduced || !sectionRef.current) return

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: () => {
        if (!sectionRef.current) return
        const vh = window.innerHeight
        const rect = sectionRef.current.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 1.15)))
        setClipProgress(p)

        if (!touched) {
          const scrollP = (vh * 0.45 - rect.top) / (vh * 0.7)
          const idx = Math.min(4, Math.max(0, Math.floor(scrollP * 5)))
          setActive(idx)
        }
      },
    })

    return () => st.kill()
  }, [reduced, touched])

  const f = fechas[active]
  const dashRadar = `${f.ang} 360`

  const clipPath = reduced
    ? 'none'
    : `circle(${3 + clipProgress * 150}% at 28% 0%)`

  return (
    <div style={{ background: 'var(--color-surface)' }}>
      <section
        ref={sectionRef}
        id="radar"
        style={{
          background: 'var(--color-text)',
          color: 'var(--color-bg)',
          scrollMarginTop: 60,
          clipPath,
          WebkitClipPath: clipPath,
        }}
      >
        <div
          style={{
            maxWidth: 'var(--content-width)',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: 'clamp(72px, 9vw, 130px) clamp(20px, 4vw, 40px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '48px 80px',
            alignItems: 'center',
          }}
        >
          {/* Left: radar dial */}
          <div
            style={{
              flex: '1 1 440px',
              minWidth: 0,
              position: 'relative',
              aspectRatio: '1',
              maxWidth: 600,
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 600 600"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              fill="none"
            >
              <circle cx="300" cy="300" r="238" stroke="#4A4A4E" strokeWidth="14" />
              <circle cx="300" cy="300" r="206" stroke="#4A4A4E" strokeWidth="3" />
              <circle
                cx="300"
                cy="300"
                r="238"
                pathLength={360}
                stroke="var(--color-primary)"
                strokeWidth="14"
                strokeDasharray={dashRadar}
                transform="rotate(-90 300 300)"
                style={{
                  transition: 'stroke-dasharray 0.8s cubic-bezier(.16,1,.3,1)',
                }}
              />
              <g fill="#D6D6D9" fontSize="19" fontWeight="500" textAnchor="middle" stroke="none">
                {MONTHS.map((m) => (
                  <text key={m.label} x={m.x} y={m.y}>
                    {m.label}
                  </text>
                ))}
              </g>
              {/* Hand */}
              <g
                style={{
                  transformOrigin: '300px 300px',
                  transform: `rotate(${f.ang}deg)`,
                  transition: 'transform 0.8s cubic-bezier(.16,1,.3,1)',
                }}
              >
                <circle cx="300" cy="62" r="19" fill="var(--color-bg)" stroke="var(--color-primary)" strokeWidth="9" />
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
                {f.dia}
              </strong>
              <span
                style={{
                  fontSize: 'clamp(18px, 1.7vw, 22px)',
                  fontWeight: 500,
                  color: '#F9A84C',
                }}
              >
                {f.falta}
              </span>
            </div>
          </div>

          {/* Right: list */}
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
            <p style={{ margin: '0 0 28px', fontSize: 20, color: '#D6D6D9' }}>
              Las fechas de 2027 que revisamos por ti.
            </p>
            <div style={{ borderTop: '2px solid var(--color-bg)' }}>
              {fechas.map((x, i) => {
                const isActive = i === active
                return (
                  <div key={i} style={{ borderBottom: '1px solid var(--color-text-muted)' }}>
                    <button
                      type="button"
                      onClick={() => {
                        setTouched(true)
                        setActive(i)
                      }}
                      onMouseEnter={() => {
                        setTouched(true)
                        setActive(i)
                      }}
                      onFocus={() => {
                        setTouched(true)
                        setActive(i)
                      }}
                      aria-expanded={isActive}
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
                        color: isActive ? '#F9A84C' : 'var(--color-bg)',
                      }}
                    >
                      {x.titulo}
                    </button>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateRows: isActive ? '1fr' : '0fr',
                        transition: 'grid-template-rows 0.5s cubic-bezier(.16,1,.3,1)',
                      }}
                    >
                      <p
                        style={{
                          margin: 0,
                          overflow: 'hidden',
                          minHeight: 0,
                          fontSize: 18,
                          color: '#D6D6D9',
                        }}
                      >
                        {x.texto}
                      </p>
                    </div>
                    <div style={{ height: 16 }} />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
