interface Props {
  preguntas: { pregunta: string; respuesta: string }[]
  /** Sin espacio arriba cuando sigue a otra seccion blanca */
  pegada?: boolean
}

export function Faq({ preguntas, pegada = false }: Props) {
  const relleno = pegada
    ? '0 clamp(20px, 4vw, 40px) clamp(64px, 8vw, 120px)'
    : 'clamp(64px, 8vw, 120px) clamp(20px, 4vw, 40px)'

  return (
    <section
      style={{
        maxWidth: 1296,
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: relleno,
        display: 'flex',
        flexWrap: 'wrap',
        gap: '28px 72px',
      }}
    >
      <h2
        data-in="1"
        style={{
          margin: 0,
          flex: '1 1 300px',
          fontWeight: 500,
          fontSize: 'clamp(36px, 4.6vw, 64px)',
          lineHeight: 1.02,
          letterSpacing: '-0.035em',
        }}
      >
        Preguntas frecuentes
      </h2>
      <div data-in="1" style={{ flex: '1.8 1 480px', minWidth: 0, borderTop: '2px solid var(--color-text)' }}>
        {preguntas.map((p, i) => (
          <details key={p.pregunta} open={i === 0} style={{ borderBottom: '1px solid var(--color-border)' }}>
            <summary
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
                padding: '22px 0',
                fontWeight: 500,
                fontSize: 'clamp(21px, 2vw, 26px)',
                lineHeight: 1.25,
                letterSpacing: '-0.01em',
              }}
            >
              {p.pregunta}
              <svg
                className="mas"
                aria-hidden="true"
                width="38"
                height="38"
                viewBox="0 0 38 38"
                style={{ flex: '0 0 auto' }}
                fill="none"
                strokeWidth={3}
              >
                <circle cx="19" cy="19" r="17" stroke="var(--color-primary)"></circle>
                <path d="M19 11v16M11 19h16" stroke="var(--color-text)"></path>
              </svg>
            </summary>
            <p style={{ margin: 0, padding: '0 58px 24px 0', fontSize: 19, color: 'var(--color-text-muted)' }}>
              {p.respuesta}
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}
