'use client'

import type React from 'react'
import { useIva } from '@/components/efectos/useIva'

export function Calculator() {
  const {
    cobro,
    cobroTxt,
    dashNormal,
    dashSiete,
    difNota,
    difTxt,
    ejemplos,
    gasto,
    gastoTxt,
    normalTxt,
    ponCobro,
    ponGasto,
    sieteTxt,
  } = useIva()

  return (
    <section id="calculadora" style={{ background: 'var(--color-surface)', scrollMarginTop: 70 }}>
      <div
        style={{
          maxWidth: 1296,
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: 'clamp(64px, 8vw, 120px) clamp(20px, 4vw, 40px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '48px 72px',
          alignItems: 'center',
        }}
      >
        <div data-in="1" style={{ flex: '1 1 440px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 26 }}>
          <h2
            style={{
              margin: 0,
              fontWeight: 500,
              fontSize: 'clamp(36px, 4.6vw, 64px)',
              lineHeight: 1.02,
              letterSpacing: '-0.035em',
              textWrap: 'balance',
            }}
          >
            ¿Te conviene el IVA al 7%?
          </h2>
          <p style={{ margin: 0, fontSize: 20, color: 'var(--color-text-muted)', maxWidth: 480 }}>
            En 2027, si estás en RESICO, puedes elegir pagarle al SAT el 7% de lo que cobras, sin restar el IVA de tus
            gastos. Mueve los números.
          </p>
          <div role="group" aria-label="Ejemplos" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {ejemplos.map((j) => (
              <button
                key={j.texto}
                type="button"
                className="bt"
                data-h="1"
                aria-pressed={j.si}
                onClick={j.usar}
                style={
                  {
                    '--f': 'var(--color-ink)',
                    font: 'inherit',
                    fontSize: 17,
                    fontWeight: 500,
                    minHeight: 46,
                    padding: '0 20px',
                    borderRadius: 23,
                    border: '2px solid var(--color-text)',
                    cursor: 'pointer',
                    background: j.fondo,
                    color: j.tinta,
                  } as React.CSSProperties
                }
              >
                {j.texto}
              </button>
            ))}
          </div>
          <div>
            <label htmlFor="p2cobro" style={{ fontWeight: 500 }}>
              Lo que cobras al mes, sin IVA
            </label>
            <input
              id="p2cobro"
              type="text"
              inputMode="numeric"
              value={cobroTxt}
              onChange={ponCobro}
              style={{
                display: 'block',
                font: 'inherit',
                fontWeight: 500,
                fontSize: 38,
                letterSpacing: '-0.02em',
                height: 62,
                boxSizing: 'border-box',
                width: '100%',
                padding: 0,
                border: 0,
                borderBottom: '2px solid var(--color-text)',
                borderRadius: 0,
                background: 'transparent',
                color: 'var(--color-text)',
              }}
            />
            <input
              type="range"
              aria-label="Ajustar lo que cobras al mes"
              min={0}
              max={1000000}
              step={5000}
              value={cobro}
              onChange={ponCobro}
              style={{ width: '100%', height: 36, margin: '4px 0 0' }}
            />
          </div>
          <div>
            <label htmlFor="p2gasto" style={{ fontWeight: 500 }}>
              Tus gastos del mes con IVA, sin IVA
            </label>
            <input
              id="p2gasto"
              type="text"
              inputMode="numeric"
              value={gastoTxt}
              onChange={ponGasto}
              style={{
                display: 'block',
                font: 'inherit',
                fontWeight: 500,
                fontSize: 38,
                letterSpacing: '-0.02em',
                height: 62,
                boxSizing: 'border-box',
                width: '100%',
                padding: 0,
                border: 0,
                borderBottom: '2px solid var(--color-text)',
                borderRadius: 0,
                background: 'transparent',
                color: 'var(--color-text)',
              }}
            />
            <input
              type="range"
              aria-label="Ajustar tus gastos del mes"
              min={0}
              max={1000000}
              step={5000}
              value={gasto}
              onChange={ponGasto}
              style={{ width: '100%', height: 36, margin: '4px 0 0' }}
            />
          </div>
        </div>
        <div
          data-in="1"
          style={{
            flex: '1 1 440px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            alignItems: 'center',
          }}
        >
          <div style={{ position: 'relative', width: '100%', maxWidth: 560, aspectRatio: 1 }}>
            <svg
              aria-hidden="true"
              viewBox="0 0 560 560"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              fill="none"
            >
              <circle cx="280" cy="280" r="254" stroke="var(--color-ring-surface)" strokeWidth={40}></circle>
              <circle cx="280" cy="280" r="202" stroke="var(--color-ring-surface)" strokeWidth={40}></circle>
              <circle
                className="anillo"
                cx="280"
                cy="280"
                r="254"
                pathLength={100}
                stroke="var(--color-text)"
                strokeWidth={40}
                strokeDasharray={dashNormal}
                transform="rotate(-90 280 280)"
              ></circle>
              <circle
                className="anillo"
                cx="280"
                cy="280"
                r="202"
                pathLength={100}
                stroke="var(--color-primary)"
                strokeWidth={40}
                strokeDasharray={dashSiete}
                transform="rotate(-90 280 280)"
              ></circle>
            </svg>
            <div
              aria-live="polite"
              style={{
                position: 'absolute',
                inset: '20%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 6,
              }}
            >
              <strong
                style={{
                  fontWeight: 600,
                  fontSize: 'clamp(38px, 4.6vw, 64px)',
                  lineHeight: 1,
                  letterSpacing: '-0.04em',
                }}
              >
                {difTxt}
              </strong>
              <span style={{ fontSize: 'clamp(16px, 1.5vw, 20px)', lineHeight: 1.3, maxWidth: 210 }}>{difNota}</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 36px', fontSize: 19 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 16, height: 16, borderRadius: '50%', background: 'var(--color-ink)' }}></span>
              {'IVA normal '}
              <strong style={{ fontWeight: 600 }}>{normalTxt}</strong>
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 16, height: 16, borderRadius: '50%', background: 'var(--color-primary)' }}></span>
              {'Opción 7% '}
              <strong style={{ fontWeight: 600 }}>{sieteTxt}</strong>
            </span>
          </div>
          <p
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.5,
              color: 'var(--color-text-muted)',
              textAlign: 'center',
              maxWidth: 460,
            }}
          >
            Estimación con tasa de 16% y sin retenciones. A tu cliente le sigues cobrando el IVA normal.
          </p>
        </div>
      </div>
    </section>
  )
}
