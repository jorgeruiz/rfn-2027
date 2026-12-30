'use client'

import { useRef, useEffect, useState } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { prefersReducedMotion } from '@/components/motion/motion-utils'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CIRCLES = [
  {
    title: 'Cumplir cada mes',
    items: ['Contabilidad e impuestos', 'Estados financieros', 'Facturación y cobranza', 'Personal y nómina', 'REPSE', 'SIROC'],
    borderColor: 'var(--color-text)',
    borderWidth: 12,
    dx: 340,
  },
  {
    title: 'Prevenir y planear',
    items: ['Planeación fiscal', 'Regularización y trámites', 'Auditoría contable y fiscal'],
    borderColor: 'var(--color-primary)',
    borderWidth: 12,
    dx: 0,
  },
  {
    title: 'Fortalecer',
    items: ['Constitución de empresas', 'Contador en tus oficinas', 'Reclutamiento contable y fiscal'],
    borderColor: 'var(--color-border)',
    borderWidth: 12,
    dx: -340,
  },
]

export function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollP, setScrollP] = useState(1)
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
        const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.8)))
        setScrollP(p)
      },
    })

    return () => st.kill()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      id="servicios"
      style={{
        padding: 'clamp(64px, 8vw, 120px) 0',
        scrollMarginTop: 40,
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-width)',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '0 clamp(20px, 4vw, 40px)',
        }}
      >
        <Reveal>
          <h2
            style={{
              margin: '0 0 48px',
              fontWeight: 500,
              fontSize: 'clamp(36px, 4.6vw, 64px)',
              lineHeight: 1.02,
              letterSpacing: '-0.035em',
              textWrap: 'balance',
              maxWidth: 760,
            }}
          >
            Todo lo contable y fiscal, en un solo despacho.
          </h2>
        </Reveal>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '16px 6px',
          }}
        >
          {CIRCLES.map((circle, i) => {
            const translateX =
              reduced || circle.dx === 0
                ? 0
                : (1 - scrollP) * circle.dx

            return (
              <div
                key={i}
                style={{
                  flex: '0 1 400px',
                  minWidth: 330,
                  maxWidth: '100%',
                  transform: `translateX(${translateX}px)`,
                  transition: reduced ? 'none' : undefined,
                }}
              >
                <div
                  className="service-circle"
                  style={{
                    aspectRatio: '1',
                    boxSizing: 'border-box',
                    borderRadius: '50%',
                    border: `${circle.borderWidth}px solid ${circle.borderColor}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '9%',
                    position: 'relative',
                    overflow: 'hidden',
                    isolation: 'isolate',
                    transition: 'border-color 0.4s',
                    cursor: 'default',
                  }}
                >
                  <h3
                    style={{
                      margin: '0 0 12px',
                      fontWeight: 600,
                      fontSize: 27,
                      lineHeight: 1.1,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {circle.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>
                    {circle.items.map((item, j) => (
                      <span key={j}>
                        {item}
                        {j < circle.items.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        .service-circle::before {
          content: "";
          position: absolute;
          z-index: -1;
          left: 50%;
          top: 50%;
          width: 20px;
          height: 20px;
          margin: -10px;
          border-radius: 50%;
          background: var(--color-primary);
          transform: scale(0);
          transition: transform 0.7s cubic-bezier(.16,1,.3,1);
        }
        .service-circle:hover::before {
          transform: scale(46);
        }
        .service-circle:hover {
          border-color: var(--color-primary) !important;
        }
        @media (max-width: 1100px) {
          .service-circle {
            transform: none !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .service-circle::before { transition: none; }
        }
      `}</style>
    </section>
  )
}
