import Image from 'next/image'
import type React from 'react'

export function SatSello() {
  return (
    <section style={{ background: 'var(--color-surface)' }}>
      <div
        style={{
          maxWidth: 1296,
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: 'clamp(64px, 8vw, 120px) clamp(20px, 4vw, 40px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '48px 80px',
          alignItems: 'center',
        }}
      >
        <div
          data-in="1"
          style={{ flex: '1 1 340px', minWidth: 0, maxWidth: 460, position: 'relative', aspectRatio: 1 }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 1000"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            fill="none"
            strokeWidth={22}
          >
            <circle cx="500" cy="500" r="486" stroke="var(--color-ring-photo)"></circle>
            <g className="giro">
              <circle
                cx="500"
                cy="500"
                r="486"
                stroke="var(--color-primary)"
                pathLength={100}
                strokeDasharray="28 72"
              ></circle>
            </g>
          </svg>
          <div style={{ position: 'absolute', inset: '8%', borderRadius: '50%', overflow: 'hidden' }}>
            <Image
              className="foto"
              src="/media/img/contadora-atendiendo-rfn.jpg"
              alt="Contadora de Respaldo Fiscal escuchando a un cliente"
              style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 22%' }}
              width={332}
              height={445}
              sizes="390px"
            />
          </div>
        </div>
        <div data-in="1" style={{ flex: '1.6 1 460px', minWidth: 0 }}>
          <h2
            style={{
              margin: '0 0 18px',
              fontWeight: 500,
              fontSize: 'clamp(36px, 4.6vw, 64px)',
              lineHeight: 1.02,
              letterSpacing: '-0.035em',
              textWrap: 'balance',
            }}
          >
            Sin sello digital no puedes facturar.
          </h2>
          <p style={{ margin: '0 0 26px', fontSize: 20, color: 'var(--color-text-muted)', maxWidth: 560 }}>
            Deber impuestos no lo bloquea por sí solo. Estas son algunas causas por las que el SAT lo puede restringir:
          </p>
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              borderTop: '2px solid var(--color-text)',
              fontSize: 'clamp(21px, 2vw, 26px)',
              fontWeight: 500,
              lineHeight: 1.25,
              letterSpacing: '-0.01em',
            }}
          >
            <li
              className="fila"
              data-h="1"
              style={
                {
                  '--z': 110,
                  padding: '22px 8px',
                  borderBottom: '1px solid var(--color-border)',
                } as React.CSSProperties
              }
            >
              <span className="tx" style={{ display: 'block' }}>
                Omitir la declaración anual o varias mensuales
              </span>
            </li>
            <li
              className="fila"
              data-h="1"
              style={
                {
                  '--z': 110,
                  padding: '22px 8px',
                  borderBottom: '1px solid var(--color-border)',
                } as React.CSSProperties
              }
            >
              <span className="tx" style={{ display: 'block' }}>
                Que no te localicen en ciertos procedimientos
              </span>
            </li>
            <li
              className="fila"
              data-h="1"
              style={
                {
                  '--z': 110,
                  padding: '22px 8px',
                  borderBottom: '1px solid var(--color-border)',
                } as React.CSSProperties
              }
            >
              <span className="tx" style={{ display: 'block' }}>
                Tener ciertos créditos firmes sin pagar
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
