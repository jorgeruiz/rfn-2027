export function IvaCartas() {
  return (
    <section style={{ background: 'var(--color-surface)' }}>
      <div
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
            margin: '0 0 40px',
            fontWeight: 500,
            fontSize: 'clamp(36px, 4.6vw, 64px)',
            lineHeight: 1.02,
            letterSpacing: '-0.035em',
          }}
        >
          Antes de elegir
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            className="carta"
            style={{
              position: 'sticky',
              top: 96,
              boxSizing: 'border-box',
              minHeight: 290,
              borderRadius: 36,
              background: 'var(--color-bg)',
              padding: 'clamp(28px, 4vw, 56px)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px 60px',
              alignItems: 'flex-start',
            }}
          >
            <h3
              style={{
                margin: 0,
                flex: '1 1 380px',
                fontWeight: 500,
                fontSize: 'clamp(34px, 4.4vw, 60px)',
                lineHeight: 1,
                letterSpacing: '-0.035em',
              }}
            >
              A tu cliente le cobras igual
            </h3>
            <p style={{ margin: 0, flex: '1 1 340px', fontSize: 21, lineHeight: 1.45 }}>
              Tus facturas siguen llevando el IVA normal. Lo que cambia es cómo calculas lo que le pagas al SAT.
            </p>
          </div>
          <div
            className="carta"
            style={{
              position: 'sticky',
              top: 116,
              boxSizing: 'border-box',
              minHeight: 290,
              borderRadius: 36,
              background: 'var(--color-card-gray)',
              padding: 'clamp(28px, 4vw, 56px)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px 60px',
              alignItems: 'flex-start',
            }}
          >
            <h3
              style={{
                margin: 0,
                flex: '1 1 380px',
                fontWeight: 500,
                fontSize: 'clamp(34px, 4.4vw, 60px)',
                lineHeight: 1,
                letterSpacing: '-0.035em',
              }}
            >
              Es solo para RESICO
            </h3>
            <p style={{ margin: 0, flex: '1 1 340px', fontSize: 21, lineHeight: 1.45 }}>
              Personas físicas con ingresos de hasta $5 millones al año y personas morales de hasta $50 millones. No
              depende de tu giro.
            </p>
          </div>
          <div
            className="carta"
            style={{
              position: 'sticky',
              top: 136,
              boxSizing: 'border-box',
              minHeight: 290,
              borderRadius: 36,
              background: 'var(--color-primary)',
              padding: 'clamp(28px, 4vw, 56px)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px 60px',
              alignItems: 'flex-start',
            }}
          >
            <h3
              style={{
                margin: 0,
                flex: '1 1 380px',
                fontWeight: 500,
                fontSize: 'clamp(34px, 4.4vw, 60px)',
                lineHeight: 1,
                letterSpacing: '-0.035em',
              }}
            >
              Tienes 30 días para avisar
            </h3>
            <p style={{ margin: 0, flex: '1 1 340px', fontSize: 21, lineHeight: 1.45 }}>
              El aviso al SAT se presenta dentro de los 30 días siguientes a tu primer cobro del año.
            </p>
          </div>
          <div
            className="carta"
            style={{
              position: 'sticky',
              top: 156,
              boxSizing: 'border-box',
              minHeight: 290,
              borderRadius: 36,
              background: 'var(--color-ink)',
              color: 'var(--color-on-ink)',
              padding: 'clamp(28px, 4vw, 56px)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px 60px',
              alignItems: 'flex-start',
            }}
          >
            <h3
              style={{
                margin: 0,
                flex: '1 1 380px',
                fontWeight: 500,
                fontSize: 'clamp(34px, 4.4vw, 60px)',
                lineHeight: 1,
                letterSpacing: '-0.035em',
              }}
            >
              Te quedas todo el año
            </h3>
            <p style={{ margin: 0, flex: '1 1 340px', fontSize: 21, lineHeight: 1.45 }}>
              Una vez que eliges, la opción aplica durante todo 2027. Por eso conviene revisar los números antes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
