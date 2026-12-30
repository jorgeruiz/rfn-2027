import Image from 'next/image'
import type React from 'react'

export function Hero() {
  return (
    <section
      id="inicio"
      style={{
        maxWidth: 1296,
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: 'clamp(28px, 3vw, 44px) clamp(20px, 4vw, 40px) clamp(56px, 7vw, 100px)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '40px 24px',
      }}
    >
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
          <span className="sube" style={{ display: 'block' }}>
            Tu empresa en orden.
          </span>
          <span
            className="sube"
            style={{ display: 'block', color: 'var(--color-heading-soft)', animationDelay: '0.15s' }}
          >
            Tu tranquilidad en marcha.
          </span>
        </h1>
        <p
          className="sube"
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
          className="sube"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 26px', alignItems: 'center', animationDelay: '0.42s' }}
        >
          <a
            className="bt"
            data-h="1"
            href="#agenda"
            style={
              {
                '--f': 'var(--color-ink)',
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
            Agenda una asesoría
          </a>
          <a
            className="liga"
            href="tel:+528177708414"
            style={{ fontWeight: 500, fontSize: 20, textDecoration: 'none', padding: '10px 0' }}
          >
            (81) 7770 8414
          </a>
        </div>
      </div>
      <div
        className="abre"
        style={{ flex: '1 1 440px', minWidth: 0, position: 'relative', aspectRatio: 1, maxWidth: 660 }}
      >
        <div data-par="26" style={{ position: 'absolute', inset: 0 }}>
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 1000"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
            fill="none"
            strokeWidth={13}
          >
            <circle cx="500" cy="500" r="490" stroke="var(--color-ring-hero)"></circle>
            <circle cx="500" cy="500" r="408" stroke="var(--color-ring-hero)"></circle>
            <circle cx="500" cy="500" r="326" stroke="var(--color-ring-hero)"></circle>
            <g className="giro">
              <circle
                cx="500"
                cy="500"
                r="490"
                stroke="var(--color-primary)"
                pathLength={100}
                strokeDasharray="22 78"
              ></circle>
            </g>
            <g className="giro b">
              <circle
                cx="500"
                cy="500"
                r="408"
                stroke="var(--color-text)"
                pathLength={100}
                strokeDasharray="12 88"
              ></circle>
            </g>
            <g className="giro c">
              <circle
                cx="500"
                cy="500"
                r="326"
                stroke="var(--color-primary)"
                pathLength={100}
                strokeDasharray="34 66"
              ></circle>
            </g>
          </svg>
        </div>
        <div data-par="-14" style={{ position: 'absolute', inset: '22%', borderRadius: '50%', overflow: 'hidden' }}>
          <Image
            className="foto"
            src="/media/img/equipo-contadores-rfn.jpg"
            alt="Equipo de Respaldo Fiscal de Negocios revisando documentos"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '38% 20%', display: 'block' }}
            width={1700}
            height={1133}
            sizes="(max-width: 900px) 56vw, 370px"
            priority
          />
        </div>
        <div
          className="orbita"
          style={{
            position: 'absolute',
            inset: 0,
            fontSize: 'clamp(14px, 1.3vw, 18px)',
            fontWeight: 500,
            lineHeight: 1.2,
            pointerEvents: 'none',
          }}
        >
          <div style={{ position: 'absolute', left: '50%', top: '9.2%' }}>
            <div
              className="derecho"
              style={{
                width: 'max-content',
                marginLeft: -58,
                marginTop: -20,
                background: 'var(--color-bg)',
                border: '2px solid var(--color-text)',
                borderRadius: 22,
                padding: '8px 16px',
              }}
            >
              Declaraciones
            </div>
          </div>
          <div style={{ position: 'absolute', left: '90.8%', top: '50%' }}>
            <div
              className="derecho"
              style={{
                width: 'max-content',
                marginLeft: -50,
                marginTop: -20,
                background: 'var(--color-bg)',
                border: '2px solid var(--color-text)',
                borderRadius: 22,
                padding: '8px 16px',
              }}
            >
              Sello digital
            </div>
          </div>
          <div style={{ position: 'absolute', left: '50%', top: '90.8%' }}>
            <div
              className="derecho"
              style={{
                width: 'max-content',
                marginLeft: -62,
                marginTop: -20,
                background: 'var(--color-bg)',
                border: '2px solid var(--color-text)',
                borderRadius: 22,
                padding: '8px 16px',
              }}
            >
              Avisos del SAT
            </div>
          </div>
          <div style={{ position: 'absolute', left: '9.2%', top: '50%' }}>
            <div
              className="derecho"
              style={{
                width: 'max-content',
                marginLeft: -44,
                marginTop: -20,
                background: 'var(--color-bg)',
                border: '2px solid var(--color-text)',
                borderRadius: 22,
                padding: '8px 16px',
              }}
            >
              Impuestos
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
