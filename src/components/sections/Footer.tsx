'use client'

import Image from 'next/image'

export function Footer() {
  return (
    <footer style={{ background: 'var(--color-text)', color: 'var(--color-bg)', position: 'relative' }}>
      <div
        style={{
          maxWidth: 'var(--content-width)',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '48px clamp(20px, 4vw, 40px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '20px 48px',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 17,
        }}
      >
        <Image
          src="/media/img/logo-rfn-blanco.png"
          alt="Respaldo Fiscal de Negocios"
          width={210}
          height={58}
          style={{ display: 'block', width: 210, height: 'auto' }}
        />
        <span>
          <a
            href="tel:+528177708414"
            style={{
              color: 'var(--color-bg)',
              textDecoration: 'none',
              display: 'inline-block',
              padding: '10px 0',
              marginRight: 26,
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
          <a
            href="mailto:info@rfn.mx"
            style={{
              color: 'var(--color-bg)',
              textDecoration: 'none',
              display: 'inline-block',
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
            info@rfn.mx
          </a>
        </span>
        <span
          style={{
            flex: '1 1 100%',
            fontSize: 15,
            color: 'var(--color-border)',
          }}
        >
          Despacho contable y fiscal en Monterrey. La información de este sitio es general y no
          sustituye una asesoría.
        </span>
      </div>
    </footer>
  )
}
