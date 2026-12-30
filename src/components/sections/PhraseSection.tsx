import type React from 'react'

interface Props {
  fragmentos: string[]
  remate: string
  /** Punto horizontal desde donde se abre el circulo */
  origen?: string
  /** Color de la seccion anterior, visible mientras el circulo se abre */
  fondo?: string
}

export function PhraseSection({ fragmentos, remate, origen = '72%', fondo = 'var(--color-bg)' }: Props) {
  return (
    <div style={{ background: fondo }}>
      <section
        data-s="1.15"
        className="inunda"
        style={{ '--cx': origen, background: 'var(--color-primary)' } as React.CSSProperties}
      >
        <div
          data-frase="1"
          style={{
            maxWidth: 1296,
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: 'clamp(88px, 12vw, 180px) clamp(20px, 4vw, 40px)',
          }}
        >
          <p
            style={{
              margin: 0,
              fontWeight: 500,
              fontSize: 'clamp(34px, 5.2vw, 74px)',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              maxWidth: 1120,
            }}
          >
            {fragmentos.map((texto) => (
              <span key={texto} data-w="1" style={texto === 'A otras, no.' ? { whiteSpace: 'nowrap' } : undefined}>
                {texto}
              </span>
            ))}
            <span
              data-w="1"
              style={{
                display: 'table',
                color: 'var(--color-on-ink)',
                background: 'var(--color-ink)',
                padding: '0.06em 0.3em 0.12em',
                marginTop: '0.35em',
                borderRadius: '0.7em',
              }}
            >
              {remate}
            </span>
          </p>
        </div>
      </section>
    </div>
  )
}
