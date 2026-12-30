import Image from 'next/image'
import Link from 'next/link'

type Pagina = '/' | '/iva-7-resico' | '/ponte-al-dia-sat'

const IVA = { texto: 'IVA al 7%', href: '/iva-7-resico' }
const SAT = { texto: 'Ponte al día', href: '/ponte-al-dia-sat' }
const INTERNAS = [{ texto: 'Inicio', href: '/' }, IVA, SAT]

const ENLACES: Record<Pagina, { texto: string; href: string }[]> = {
  '/': [IVA, { texto: 'Radar 2027', href: '#radar' }, SAT, { texto: 'Servicios', href: '#servicios' }],
  '/iva-7-resico': INTERNAS,
  '/ponte-al-dia-sat': INTERNAS,
}

export function Header({ pagina }: { pagina: Pagina }) {
  const casa = pagina === '/' ? '#inicio' : '/'
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 20, background: 'var(--color-bg)' }}>
      <div
        style={{
          maxWidth: 1296,
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '12px clamp(20px, 4vw, 40px)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '4px 28px',
        }}
      >
        <a href={casa} aria-label="Respaldo Fiscal de Negocios, inicio" style={{ display: 'block' }}>
          <Image
            src="/media/img/logo-rfn-gris.png"
            alt="Respaldo Fiscal de Negocios"
            style={{ display: 'block', width: 172, height: 'auto' }}
            width={900}
            height={271}
            sizes="172px"
            priority
          />
        </a>
        <nav
          aria-label="Principal"
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0 26px', fontSize: 17 }}
        >
          {ENLACES[pagina].map((e) => {
            const actual = e.href === pagina
            return (
              <Link
                key={e.href}
                className="liga gr"
                href={e.href}
                aria-current={actual ? 'page' : undefined}
                style={{ textDecoration: 'none', padding: '11px 0', fontWeight: actual ? 600 : undefined }}
              >
                {e.texto}
              </Link>
            )
          })}
          <a
            className="liga"
            href="#agenda"
            style={{
              textDecoration: 'none',
              padding: '11px 0',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontWeight: 600,
            }}
          >
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth={4}>
              <circle cx="12" cy="12" r="9" stroke="var(--color-ring)"></circle>
              <circle
                className="avance"
                cx="12"
                cy="12"
                r="9"
                pathLength={100}
                stroke="var(--color-primary)"
                transform="rotate(-90 12 12)"
              ></circle>
            </svg>
            Agenda
          </a>
        </nav>
      </div>
    </header>
  )
}
