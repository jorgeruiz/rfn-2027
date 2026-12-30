'use client'

import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'IVA al 7%', href: '/iva-7-resico', hideOnMobile: true },
  { label: 'Radar 2027', href: '#radar', hideOnMobile: true },
  { label: 'Ponte al día', href: '/ponte-al-dia-sat', hideOnMobile: true },
  { label: 'Servicios', href: '#servicios', hideOnMobile: true },
]

export function Header() {
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0)
    }

    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: updateProgress,
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.onUpdate === updateProgress) t.kill()
      })
    }
  }, [])

  const dashArray = `${progress * 100} 100`

  return (
    <header
      ref={headerRef}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 20,
        background: 'var(--color-bg)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-width)',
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
        <a href="#inicio" aria-label="Respaldo Fiscal de Negocios, inicio">
          <Image
            src="/media/img/logo-rfn-gris.png"
            alt="Respaldo Fiscal de Negocios"
            width={172}
            height={48}
            style={{ display: 'block', width: 172, height: 'auto' }}
            priority
          />
        </a>

        <button
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="menu-toggle"
          style={{
            display: 'none',
            background: 'transparent',
            border: 0,
            cursor: 'pointer',
            padding: 8,
            font: 'inherit',
            fontSize: 'var(--text-lg)',
            fontWeight: 600,
          }}
        >
          {menuOpen ? '✕' : 'Menú'}
        </button>

        <nav
          aria-label="Principal"
          className={menuOpen ? 'nav-open' : ''}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0 26px',
            fontSize: 17,
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={link.hideOnMobile ? 'nav-link-desktop' : ''}
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: 'none',
                padding: '11px 0',
                position: 'relative' as const,
                backgroundImage: `linear-gradient(var(--color-primary), var(--color-primary))`,
                backgroundPosition: '0 100%',
                backgroundSize: '0 3px',
                backgroundRepeat: 'no-repeat',
                transition: 'background-size 0.4s',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget.style.backgroundSize = '100% 3px')
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget.style.backgroundSize = '0 3px')
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#agenda"
            onClick={() => setMenuOpen(false)}
            style={{
              textDecoration: 'none',
              padding: '11px 0',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontWeight: 600,
            }}
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="4"
            >
              <circle cx="12" cy="12" r="9" stroke="#E4E4E6" />
              <circle
                cx="12"
                cy="12"
                r="9"
                pathLength={100}
                stroke="var(--color-primary)"
                strokeDasharray={dashArray}
                transform="rotate(-90 12 12)"
                style={{ transition: 'stroke-dasharray 0.3s' }}
              />
            </svg>
            Agenda
          </a>
        </nav>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            top: 72,
            background: 'var(--color-bg)',
            zIndex: 19,
            display: 'flex',
            flexDirection: 'column',
            padding: '40px clamp(20px, 4vw, 40px)',
            gap: 8,
          }}
        >
          {[
            ...NAV_LINKS,
            { label: 'Agenda una asesoría', href: '#agenda', hideOnMobile: false },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: 'none',
                fontSize: 'clamp(24px, 5vw, 32px)',
                fontWeight: 500,
                padding: '16px 0',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .nav-link-desktop { display: none !important; }
          .menu-toggle { display: block !important; }
        }
      `}</style>
    </header>
  )
}
