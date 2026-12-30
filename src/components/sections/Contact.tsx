'use client'

import { useState, useRef, useEffect } from 'react'
import { prefersReducedMotion } from '@/components/motion/motion-utils'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [clipP, setClipP] = useState(1)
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
        const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 1.1)))
        setClipP(p)
      },
    })

    return () => st.kill()
  }, [reduced])

  const clipPath = reduced ? 'none' : `circle(${3 + clipP * 150}% at 50% 0%)`

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      ref={sectionRef}
      id="agenda"
      style={{
        background: 'var(--color-primary)',
        position: 'relative',
        overflow: 'hidden',
        scrollMarginTop: 60,
        clipPath,
        WebkitClipPath: clipPath,
      }}
    >
      {/* Decorative rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 1000"
        style={{
          position: 'absolute',
          left: '-34%',
          bottom: '-88%',
          width: '74%',
          height: 'auto',
          overflow: 'visible',
        }}
        fill="none"
        strokeWidth="16"
      >
        <circle cx="500" cy="500" r="490" stroke="#FBAF5C" />
        <circle cx="500" cy="500" r="400" stroke="#FBAF5C" />
        <circle cx="500" cy="500" r="310" stroke="#FBAF5C" />
        <g className="contact-ring-spin">
          <circle
            cx="500"
            cy="500"
            r="490"
            stroke="var(--color-bg)"
            pathLength={100}
            strokeDasharray="16 84"
          />
        </g>
        <g className="contact-ring-reverse">
          <circle
            cx="500"
            cy="500"
            r="400"
            stroke="var(--color-text)"
            pathLength={100}
            strokeDasharray="10 90"
          />
        </g>
      </svg>

      <div
        style={{
          maxWidth: 'var(--content-width)',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: 'clamp(72px, 9vw, 130px) clamp(20px, 4vw, 40px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '48px 80px',
          position: 'relative',
        }}
      >
        <div style={{ flex: '1 1 460px', minWidth: 0 }}>
          <h2
            style={{
              margin: '0 0 20px',
              fontWeight: 500,
              fontSize: 'clamp(44px, 6.4vw, 92px)',
              lineHeight: 0.96,
              letterSpacing: '-0.045em',
            }}
          >
            Tú atiende tu negocio.
          </h2>
          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.35 }}>
            Nosotros te respaldamos.
          </p>
        </div>

        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 22,
                background: 'var(--color-bg)',
                borderRadius: 'var(--radius)',
                padding: 'clamp(24px, 3vw, 40px)',
              }}
            >
              <label style={{ fontWeight: 500, fontSize: 17 }}>
                Nombre
                <input
                  type="text"
                  name="nombre"
                  autoComplete="name"
                  required
                  style={{
                    display: 'block',
                    font: 'inherit',
                    fontWeight: 400,
                    fontSize: 22,
                    height: 50,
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
              </label>
              <label style={{ fontWeight: 500, fontSize: 17 }}>
                Teléfono
                <input
                  type="tel"
                  name="telefono"
                  autoComplete="tel"
                  required
                  style={{
                    display: 'block',
                    font: 'inherit',
                    fontWeight: 400,
                    fontSize: 22,
                    height: 50,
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
              </label>
              <label style={{ fontWeight: 500, fontSize: 17 }}>
                ¿Qué quieres revisar?
                <select
                  name="motivo"
                  style={{
                    display: 'block',
                    font: 'inherit',
                    fontWeight: 400,
                    fontSize: 20,
                    height: 50,
                    boxSizing: 'border-box',
                    width: '100%',
                    padding: 0,
                    border: 0,
                    borderBottom: '2px solid var(--color-text)',
                    borderRadius: 0,
                    background: 'var(--color-bg)',
                    color: 'var(--color-text)',
                  }}
                >
                  <option>Un despacho que me respalde</option>
                  <option>Si me conviene el IVA al 7%</option>
                  <option>Ponerme al día con el SAT</option>
                </select>
              </label>
              <button
                type="submit"
                className="contact-submit"
                style={{
                  font: 'inherit',
                  fontWeight: 600,
                  fontSize: 20,
                  minHeight: 62,
                  border: 0,
                  borderRadius: 31,
                  background: 'var(--color-text)',
                  color: 'var(--color-bg)',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  isolation: 'isolate',
                  transition: 'color 0.3s',
                }}
              >
                Agenda una asesoría
              </button>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--color-text-muted)' }}>
                Usamos tus datos solo para contactarte.{' '}
                <a href="#agenda" style={{ color: 'var(--color-text)' }}>
                  Aviso de privacidad
                </a>
              </p>
            </form>
          ) : (
            <div
              role="status"
              className="contact-success"
              style={{
                background: 'var(--color-bg)',
                borderRadius: 'var(--radius)',
                padding: '48px 40px',
                animation: 'abre 1.4s cubic-bezier(.16,1,.3,1) backwards',
              }}
            >
              <p
                style={{
                  margin: '0 0 10px',
                  fontWeight: 600,
                  fontSize: 36,
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                }}
              >
                Recibimos tus datos.
              </p>
              <p style={{ margin: 0, fontSize: 20 }}>Te llamamos para agendar.</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes abre {
          from { transform: scale(.7); opacity: 0; }
        }
        .contact-ring-spin {
          transform-origin: 500px 500px;
          animation: ring-rotate 26s linear infinite;
        }
        .contact-ring-reverse {
          transform-origin: 500px 500px;
          animation: ring-rotate 38s linear infinite reverse;
        }
        @keyframes ring-rotate {
          to { transform: rotate(360deg); }
        }
        .contact-submit::before {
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
        .contact-submit:hover::before {
          transform: scale(60);
        }
        .contact-submit:hover {
          color: var(--color-text) !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .contact-ring-spin, .contact-ring-reverse { animation: none; }
          .contact-success { animation: none !important; }
          .contact-submit::before { transition: none; }
        }
      `}</style>
    </section>
  )
}
