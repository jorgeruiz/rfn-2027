'use client'

import { Reveal } from '@/components/motion/Reveal'

const ROWS = [
  { label: '¿Me conviene el IVA al 7%?', href: '/iva-7-resico' },
  { label: 'Tengo pendientes con el SAT', href: '/ponte-al-dia-sat' },
  { label: 'Mi contador no me responde', href: '#agenda' },
]

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      width="46"
      height="46"
      viewBox="0 0 46 46"
      style={{ flex: '0 0 auto', marginRight: 14 }}
      fill="none"
      stroke="var(--color-text)"
      strokeWidth="4"
    >
      <path d="M6 23h32M25 10l13 13-13 13" />
    </svg>
  )
}

export function WhatBringsYou() {
  return (
    <section
      style={{
        maxWidth: 'var(--content-width)',
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: 'clamp(64px, 8vw, 120px) clamp(20px, 4vw, 40px)',
      }}
    >
      <Reveal>
        <h2
          style={{
            margin: '0 0 36px',
            fontWeight: 500,
            fontSize: 'clamp(36px, 4.6vw, 64px)',
            lineHeight: 1.02,
            letterSpacing: '-0.035em',
            textWrap: 'balance',
          }}
        >
          ¿Qué te trae por aquí?
        </h2>
      </Reveal>
      <Reveal>
        <div style={{ borderTop: '2px solid var(--color-text)' }}>
          {ROWS.map((row) => (
            <a
              key={row.label}
              href={row.href}
              className="what-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                padding: '34px 8px',
                borderBottom: '1px solid var(--color-border)',
                textDecoration: 'none',
                position: 'relative',
                overflow: 'hidden',
                isolation: 'isolate',
              }}
            >
              <span
                className="what-row-text"
                style={{
                  flex: '1 1 0',
                  minWidth: 0,
                  fontWeight: 500,
                  fontSize: 'clamp(26px, 3.4vw, 46px)',
                  lineHeight: 1.08,
                  letterSpacing: '-0.025em',
                  transition: 'transform 0.5s cubic-bezier(.16,1,.3,1)',
                }}
              >
                {row.label}
              </span>
              <span
                className="what-row-arrow"
                style={{
                  transition: 'transform 0.5s cubic-bezier(.16,1,.3,1)',
                }}
              >
                <ArrowIcon />
              </span>
            </a>
          ))}
        </div>
      </Reveal>

      <style>{`
        .what-row::before {
          content: "";
          position: absolute;
          z-index: -1;
          left: var(--mx, 50%);
          top: var(--my, 50%);
          width: 20px;
          height: 20px;
          margin: -10px;
          border-radius: 50%;
          background: var(--color-primary);
          transform: scale(0);
          transition: transform 0.7s cubic-bezier(.16,1,.3,1);
        }
        .what-row:hover::before,
        .what-row:focus-visible::before {
          transform: scale(140);
        }
        .what-row:hover .what-row-text {
          transform: translateX(18px);
        }
        .what-row:hover .what-row-arrow {
          transform: translateX(10px) rotate(-45deg);
        }
        @media (prefers-reduced-motion: reduce) {
          .what-row::before { transition: none; }
          .what-row:hover .what-row-text,
          .what-row:hover .what-row-arrow { transform: none; }
        }
      `}</style>
    </section>
  )
}
