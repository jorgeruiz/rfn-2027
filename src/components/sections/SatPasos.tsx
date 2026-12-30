export function SatPasos() {
  return (
    <section
      style={{
        maxWidth: 1296,
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: 'clamp(64px, 8vw, 120px) clamp(20px, 4vw, 40px)',
      }}
    >
      <h2
        data-in="1"
        style={{
          margin: '0 0 52px',
          fontWeight: 500,
          fontSize: 'clamp(36px, 4.6vw, 64px)',
          lineHeight: 1.02,
          letterSpacing: '-0.035em',
        }}
      >
        Cómo te ayudamos
      </h2>
      <ol
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '48px 40px',
        }}
      >
        <li data-in="1">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            style={{ width: 168, height: 168, display: 'block', marginBottom: 22 }}
            fill="none"
          >
            <circle cx="100" cy="100" r="88" stroke="var(--color-ring)" strokeWidth={16}></circle>
            <circle
              className="paso"
              cx="100"
              cy="100"
              r="88"
              pathLength={100}
              stroke="var(--color-primary)"
              strokeWidth={16}
              strokeDasharray="33.3 100"
              transform="rotate(-90 100 100)"
            ></circle>
            <text x="100" y="124" textAnchor="middle" fill="var(--color-text)" fontSize="70" fontWeight="600">
              1
            </text>
          </svg>
          <h3 style={{ margin: '0 0 8px', fontWeight: 600, fontSize: 30, lineHeight: 1.1, letterSpacing: '-0.025em' }}>
            Revisamos
          </h3>
          <p style={{ margin: 0, fontSize: 19, color: 'var(--color-text-muted)' }}>
            Vemos qué falta, de qué años y qué requisitos cumples.
          </p>
        </li>
        <li data-in="1" style={{ transitionDelay: '0.12s' }}>
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            style={{ width: 168, height: 168, display: 'block', marginBottom: 22 }}
            fill="none"
          >
            <circle cx="100" cy="100" r="88" stroke="var(--color-ring)" strokeWidth={16}></circle>
            <circle
              className="paso"
              cx="100"
              cy="100"
              r="88"
              pathLength={100}
              stroke="var(--color-primary)"
              strokeWidth={16}
              strokeDasharray="66.6 100"
              transform="rotate(-90 100 100)"
            ></circle>
            <text x="100" y="124" textAnchor="middle" fill="var(--color-text)" fontSize="70" fontWeight="600">
              2
            </text>
          </svg>
          <h3 style={{ margin: '0 0 8px', fontWeight: 600, fontSize: 30, lineHeight: 1.1, letterSpacing: '-0.025em' }}>
            Regularizamos
          </h3>
          <p style={{ margin: 0, fontSize: 19, color: 'var(--color-text-muted)' }}>
            Te ayudamos con las declaraciones y los trámites para ponerte al corriente.
          </p>
        </li>
        <li data-in="1" style={{ transitionDelay: '0.24s' }}>
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            style={{ width: 168, height: 168, display: 'block', marginBottom: 22 }}
            fill="none"
          >
            <circle cx="100" cy="100" r="88" stroke="var(--color-ring)" strokeWidth={16}></circle>
            <circle
              className="paso"
              cx="100"
              cy="100"
              r="88"
              pathLength={100}
              stroke="var(--color-primary)"
              strokeWidth={16}
              strokeDasharray="101 101"
              transform="rotate(-90 100 100)"
            ></circle>
            <text x="100" y="124" textAnchor="middle" fill="var(--color-text)" fontSize="70" fontWeight="600">
              3
            </text>
          </svg>
          <h3 style={{ margin: '0 0 8px', fontWeight: 600, fontSize: 30, lineHeight: 1.1, letterSpacing: '-0.025em' }}>
            Prevenimos
          </h3>
          <p style={{ margin: 0, fontSize: 19, color: 'var(--color-text-muted)' }}>
            Vigilamos tu situación y te avisamos a tiempo.
          </p>
        </li>
      </ol>
    </section>
  )
}
