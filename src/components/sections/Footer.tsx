import Image from 'next/image'

export function Footer() {
  return (
    <footer style={{ background: 'var(--color-ink)', color: 'var(--color-on-ink)', position: 'relative' }}>
      <div
        style={{
          maxWidth: 1296,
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
          style={{ width: 210, height: 'auto', display: 'block' }}
          width={900}
          height={271}
          sizes="210px"
        />
        <span>
          <a
            className="liga"
            href="tel:+528177708414"
            style={{
              color: 'var(--color-on-ink)',
              textDecoration: 'none',
              display: 'inline-block',
              padding: '10px 0',
              marginRight: 26,
            }}
          >
            (81) 7770 8414
          </a>
          <a
            className="liga"
            href="mailto:info@rfn.mx"
            style={{ color: 'var(--color-on-ink)', textDecoration: 'none', display: 'inline-block', padding: '10px 0' }}
          >
            info@rfn.mx
          </a>
        </span>
        <span style={{ flex: '1 1 100%', fontSize: 15, color: 'var(--color-border)' }}>
          Despacho contable y fiscal en Monterrey. La información de este sitio es general y no sustituye una asesoría.
        </span>
      </div>
    </footer>
  )
}
