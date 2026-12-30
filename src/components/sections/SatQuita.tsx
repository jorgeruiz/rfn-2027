export function SatQuita() {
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
          margin: '0 0 48px',
          fontWeight: 500,
          fontSize: 'clamp(36px, 4.6vw, 64px)',
          lineHeight: 1.02,
          letterSpacing: '-0.035em',
          textWrap: 'balance',
        }}
      >
        Qué se puede quitar y qué sí se paga
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '44px 56px' }}>
        <div data-s="0.85" className="quita" style={{ flex: '3 1 28px', minWidth: 'min(100%, 330px)' }}>
          <h3 style={{ margin: '0 0 18px', fontWeight: 600, fontSize: 22 }}>Se puede quitar</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(158px, 1fr))', gap: 14 }}>
            <div
              className="bola"
              style={{
                position: 'relative',
                aspectRatio: 1,
                boxSizing: 'border-box',
                borderRadius: '50%',
                border: '10px solid var(--color-card-gray)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                fontWeight: 500,
                fontSize: 'clamp(20px, 1.9vw, 25px)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Multas
            </div>
            <div
              className="bola"
              style={{
                position: 'relative',
                aspectRatio: 1,
                boxSizing: 'border-box',
                borderRadius: '50%',
                border: '10px solid var(--color-card-gray)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                fontWeight: 500,
                fontSize: 'clamp(20px, 1.9vw, 25px)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Recargos
            </div>
            <div
              className="bola"
              style={{
                position: 'relative',
                aspectRatio: 1,
                boxSizing: 'border-box',
                borderRadius: '50%',
                border: '10px solid var(--color-card-gray)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                fontWeight: 500,
                fontSize: 'clamp(20px, 1.9vw, 25px)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Gastos de ejecución
            </div>
          </div>
        </div>
        <div data-in="1" style={{ flex: '2 1 14px', minWidth: 'min(100%, 330px)' }}>
          <h3 style={{ margin: '0 0 18px', fontWeight: 600, fontSize: 22 }}>Sí se paga</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(158px, 1fr))', gap: 14 }}>
            <div
              style={{
                aspectRatio: 1,
                boxSizing: 'border-box',
                borderRadius: '50%',
                background: 'var(--color-ink)',
                color: 'var(--color-on-ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                fontWeight: 500,
                fontSize: 'clamp(20px, 1.9vw, 25px)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              El impuesto
            </div>
            <div
              style={{
                aspectRatio: 1,
                boxSizing: 'border-box',
                borderRadius: '50%',
                background: 'var(--color-ink)',
                color: 'var(--color-on-ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                fontWeight: 500,
                fontSize: 'clamp(20px, 1.9vw, 25px)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Su actualización
            </div>
          </div>
        </div>
      </div>
      <p
        data-in="1"
        style={{ margin: '36px 0 0', fontSize: 19, lineHeight: 1.5, color: 'var(--color-text-muted)', maxWidth: 760 }}
      >
        Aplica a adeudos de 2025 o de años anteriores, si presentas tus declaraciones, pagas en una sola exhibición a
        más tardar el 31 de diciembre de 2027 y cumples los demás requisitos. Los revisamos contigo antes de empezar.
      </p>
    </section>
  )
}
