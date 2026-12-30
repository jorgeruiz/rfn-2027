'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { prefersReducedMotion } from '@/components/motion/motion-utils'

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return

    const el = rootRef.current
    const handler = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      el.querySelectorAll<HTMLElement>('[data-par]').forEach((n) => {
        const k = Number(n.dataset.par)
        n.style.transition = 'transform 0.8s cubic-bezier(.16,1,.3,1)'
        n.style.transform = `translate(${x * k}px, ${y * k}px)`
      })
    }
    el.addEventListener('pointermove', handler)
    return () => el.removeEventListener('pointermove', handler)
  }, [])

  return (
    <section
      ref={rootRef}
      id="inicio"
      style={{
        maxWidth: 'var(--content-width)',
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: 'clamp(28px, 3vw, 44px) clamp(20px, 4vw, 40px) clamp(56px, 7vw, 100px)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '40px 24px',
      }}
    >
      {/* Text side */}
      <div
        style={{
          flex: '1 1 500px',
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontWeight: 500,
            fontSize: 'clamp(46px, 6vw, 84px)',
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            textWrap: 'balance',
          }}
        >
          <span className="hero-sube" style={{ display: 'block' }}>
            Tu empresa en orden.
          </span>
          <span
            className="hero-sube"
            style={{
              display: 'block',
              color: '#77777B',
              animationDelay: '0.15s',
            }}
          >
            Tu tranquilidad en marcha.
          </span>
        </h1>
        <p
          className="hero-sube"
          style={{
            margin: 0,
            fontSize: 'clamp(19px, 1.7vw, 23px)',
            lineHeight: 1.45,
            maxWidth: 470,
            animationDelay: '0.3s',
          }}
        >
          Vigilamos tu situación fiscal y te avisamos antes de que sea un problema.
        </p>
        <div
          className="hero-sube"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px 26px',
            alignItems: 'center',
            animationDelay: '0.42s',
          }}
        >
          <a
            href="#agenda"
            className="btn-fill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: 62,
              boxSizing: 'border-box',
              padding: '0 34px',
              borderRadius: 31,
              background: 'var(--color-primary)',
              color: 'var(--color-on-primary)',
              fontWeight: 600,
              fontSize: 20,
              textDecoration: 'none',
              position: 'relative',
              overflow: 'hidden',
              isolation: 'isolate',
              transition: 'color 0.3s',
            }}
          >
            Agenda una asesoría
          </a>
          <a
            href="tel:+528177708414"
            style={{
              fontWeight: 500,
              fontSize: 20,
              textDecoration: 'none',
              padding: '10px 0',
              backgroundImage: 'linear-gradient(var(--color-primary), var(--color-primary))',
              backgroundPosition: '0 100%',
              backgroundSize: '0 3px',
              backgroundRepeat: 'no-repeat',
              transition: 'background-size 0.4s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundSize = '100% 3px'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundSize = '0 3px'
            }}
          >
            (81) 7770 8414
          </a>
        </div>
      </div>

      {/* Orbital rings illustration */}
      <div
        className="hero-abre"
        style={{
          flex: '1 1 440px',
          minWidth: 0,
          position: 'relative',
          aspectRatio: '1',
          maxWidth: 660,
        }}
      >
        <div data-par="26" style={{ position: 'absolute', inset: 0 }}>
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 1000"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              overflow: 'visible',
            }}
            fill="none"
            strokeWidth="13"
          >
            <circle cx="500" cy="500" r="490" stroke="#ECECEE" />
            <circle cx="500" cy="500" r="408" stroke="#ECECEE" />
            <circle cx="500" cy="500" r="326" stroke="#ECECEE" />
            <g className="ring-spin">
              <circle
                cx="500"
                cy="500"
                r="490"
                stroke="var(--color-primary)"
                pathLength={100}
                strokeDasharray="22 78"
              />
            </g>
            <g className="ring-spin-reverse">
              <circle
                cx="500"
                cy="500"
                r="408"
                stroke="var(--color-text)"
                pathLength={100}
                strokeDasharray="12 88"
              />
            </g>
            <g className="ring-spin-fast">
              <circle
                cx="500"
                cy="500"
                r="326"
                stroke="var(--color-primary)"
                pathLength={100}
                strokeDasharray="34 66"
              />
            </g>
          </svg>
        </div>

        {/* Center photo */}
        <div
          data-par="-14"
          style={{
            position: 'absolute',
            inset: '22%',
            borderRadius: '50%',
            overflow: 'hidden',
          }}
        >
          <Image
            src="/media/img/equipo-contadores-rfn.jpg"
            alt="Equipo de Respaldo Fiscal de Negocios revisando documentos"
            fill
            sizes="(max-width: 768px) 60vw, 400px"
            style={{
              objectFit: 'cover',
              objectPosition: '38% 20%',
              filter: 'grayscale(1)',
              transition: 'filter 0.8s, transform 1.2s cubic-bezier(.16,1,.3,1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.filter = 'grayscale(0)'
              e.currentTarget.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = 'grayscale(1)'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          />
        </div>

        {/* Orbiting labels */}
        <div
          className="orbit-container"
          style={{
            position: 'absolute',
            inset: 0,
            fontSize: 'clamp(14px, 1.3vw, 18px)',
            fontWeight: 500,
            lineHeight: 1.2,
            pointerEvents: 'none',
          }}
        >
          {[
            { label: 'Declaraciones', top: '9.2%', left: '50%', mx: -58 },
            { label: 'Sello digital', top: '50%', left: '90.8%', mx: -50 },
            { label: 'Avisos del SAT', top: '90.8%', left: '50%', mx: -62 },
            { label: 'Impuestos', top: '50%', left: '9.2%', mx: -44 },
          ].map((item) => (
            <div
              key={item.label}
              className="orbit-label"
              style={{
                position: 'absolute',
                left: item.left,
                top: item.top,
              }}
            >
              <div
                style={{
                  width: 'max-content',
                  marginLeft: item.mx,
                  marginTop: -20,
                  background: 'var(--color-bg)',
                  border: '2px solid var(--color-text)',
                  borderRadius: 22,
                  padding: '8px 16px',
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hero-sube {
          animation: sube 1s cubic-bezier(.16,1,.3,1) backwards;
        }
        .hero-abre {
          animation: abre 1.4s cubic-bezier(.16,1,.3,1) backwards;
        }
        @keyframes sube {
          from { transform: translateY(60px); opacity: 0; }
        }
        @keyframes abre {
          from { transform: scale(.7); opacity: 0; }
        }
        .ring-spin {
          transform-origin: 500px 500px;
          animation: ring-rotate 26s linear infinite;
        }
        .ring-spin-reverse {
          transform-origin: 500px 500px;
          animation: ring-rotate 38s linear infinite reverse;
        }
        .ring-spin-fast {
          transform-origin: 500px 500px;
          animation: ring-rotate 18s linear infinite;
        }
        .orbit-container {
          animation: ring-rotate 80s linear infinite;
        }
        .orbit-label > div {
          animation: ring-rotate 80s linear infinite reverse;
        }
        @keyframes ring-rotate {
          to { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-sube, .hero-abre { animation: none; }
          .ring-spin, .ring-spin-reverse, .ring-spin-fast,
          .orbit-container, .orbit-label > div { animation: none; }
        }
      `}</style>
    </section>
  )
}
