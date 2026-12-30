import Link from 'next/link'
import type React from 'react'

export function WhatBringsYou() {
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
      <div data-in="1" style={{ borderTop: '2px solid var(--color-text)' }}>
        <Link
          className="fila"
          data-h="1"
          href="/iva-7-resico"
          style={
            {
              '--z': 140,
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              padding: '34px 8px',
              borderBottom: '1px solid var(--color-border)',
              textDecoration: 'none',
            } as React.CSSProperties
          }
        >
          <span
            className="tx"
            style={{
              flex: '1 1 0',
              minWidth: 0,
              fontWeight: 500,
              fontSize: 'clamp(26px, 3.4vw, 46px)',
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
            }}
          >
            ¿Me conviene el IVA al 7%?
          </span>
          <svg
            className="fl"
            aria-hidden="true"
            width="46"
            height="46"
            viewBox="0 0 46 46"
            style={{ flex: '0 0 auto', marginRight: 14 }}
            fill="none"
            stroke="var(--color-text)"
            strokeWidth={4}
          >
            <path d="M6 23h32M25 10l13 13-13 13"></path>
          </svg>
        </Link>
        <Link
          className="fila"
          data-h="1"
          href="/ponte-al-dia-sat"
          style={
            {
              '--z': 140,
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              padding: '34px 8px',
              borderBottom: '1px solid var(--color-border)',
              textDecoration: 'none',
            } as React.CSSProperties
          }
        >
          <span
            className="tx"
            style={{
              flex: '1 1 0',
              minWidth: 0,
              fontWeight: 500,
              fontSize: 'clamp(26px, 3.4vw, 46px)',
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
            }}
          >
            Tengo pendientes con el SAT
          </span>
          <svg
            className="fl"
            aria-hidden="true"
            width="46"
            height="46"
            viewBox="0 0 46 46"
            style={{ flex: '0 0 auto', marginRight: 14 }}
            fill="none"
            stroke="var(--color-text)"
            strokeWidth={4}
          >
            <path d="M6 23h32M25 10l13 13-13 13"></path>
          </svg>
        </Link>
        <a
          className="fila"
          data-h="1"
          href="#agenda"
          style={
            {
              '--z': 140,
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              padding: '34px 8px',
              borderBottom: '1px solid var(--color-border)',
              textDecoration: 'none',
            } as React.CSSProperties
          }
        >
          <span
            className="tx"
            style={{
              flex: '1 1 0',
              minWidth: 0,
              fontWeight: 500,
              fontSize: 'clamp(26px, 3.4vw, 46px)',
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
            }}
          >
            Mi contador no me responde
          </span>
          <svg
            className="fl"
            aria-hidden="true"
            width="46"
            height="46"
            viewBox="0 0 46 46"
            style={{ flex: '0 0 auto', marginRight: 14 }}
            fill="none"
            stroke="var(--color-text)"
            strokeWidth={4}
          >
            <path d="M6 23h32M25 10l13 13-13 13"></path>
          </svg>
        </a>
      </div>
    </section>
  )
}
