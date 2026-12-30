import type React from 'react'

export function Services() {
  return (
    <section id="servicios" style={{ padding: 'clamp(64px, 8vw, 120px) 0', scrollMarginTop: 40 }}>
      <div style={{ maxWidth: 1296, margin: '0 auto', boxSizing: 'border-box', padding: '0 clamp(20px, 4vw, 40px)' }}>
        <h2
          data-in="1"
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
        <div data-s="0.8" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px 6px' }}>
          <div
            className="junta"
            style={{ '--dx': '340px', flex: '0 1 400px', minWidth: 330, maxWidth: '100%' } as React.CSSProperties}
          >
            <div
              className="circ"
              data-h="1"
              style={
                {
                  '--z': 46,
                  aspectRatio: 1,
                  boxSizing: 'border-box',
                  borderRadius: '50%',
                  border: '12px solid var(--color-text)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '9%',
                } as React.CSSProperties
              }
            >
              <h3
                style={{ margin: '0 0 12px', fontWeight: 600, fontSize: 27, lineHeight: 1.1, letterSpacing: '-0.02em' }}
              >
                Cumplir cada mes
              </h3>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>
                Contabilidad e impuestos
                <br />
                Estados financieros
                <br />
                Facturación y cobranza
                <br />
                Personal y nómina
                <br />
                REPSE
                <br />
                SIROC
              </p>
            </div>
          </div>
          <div style={{ flex: '0 1 400px', minWidth: 330, maxWidth: '100%' }}>
            <div
              className="circ"
              data-h="1"
              style={
                {
                  '--z': 46,
                  aspectRatio: 1,
                  boxSizing: 'border-box',
                  borderRadius: '50%',
                  border: '12px solid var(--color-primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '9%',
                } as React.CSSProperties
              }
            >
              <h3
                style={{ margin: '0 0 12px', fontWeight: 600, fontSize: 27, lineHeight: 1.1, letterSpacing: '-0.02em' }}
              >
                Prevenir y planear
              </h3>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>
                Planeación fiscal
                <br />
                Regularización y trámites
                <br />
                Auditoría contable y fiscal
              </p>
            </div>
          </div>
          <div
            className="junta"
            style={{ '--dx': '-340px', flex: '0 1 400px', minWidth: 330, maxWidth: '100%' } as React.CSSProperties}
          >
            <div
              className="circ"
              data-h="1"
              style={
                {
                  '--z': 46,
                  aspectRatio: 1,
                  boxSizing: 'border-box',
                  borderRadius: '50%',
                  border: '12px solid var(--color-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '9%',
                } as React.CSSProperties
              }
            >
              <h3
                style={{ margin: '0 0 12px', fontWeight: 600, fontSize: 27, lineHeight: 1.1, letterSpacing: '-0.02em' }}
              >
                Fortalecer
              </h3>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>
                Constitución de empresas
                <br />
                Contador en tus oficinas
                <br />
                Reclutamiento contable y fiscal
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
