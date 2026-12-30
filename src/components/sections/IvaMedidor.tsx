'use client'

import { useRef, useState } from 'react'
import { useAlScroll } from '@/components/efectos/Escena'
import { useIvaCompartido } from '@/components/efectos/IvaProvider'

export function IvaMedidor() {
  const { ratio, ratioTxt } = useIvaCompartido()
  const [visto, setVisto] = useState(false)
  const seccion = useRef<HTMLElement>(null)

  useAlScroll(({ movimiento, alto }) => {
    const el = seccion.current
    if (el && (!movimiento || el.getBoundingClientRect().top < alto * 0.6)) setVisto(true)
  })

  const giroAguja = `rotate(${visto ? Math.min(ratio, 1) * 180 : 0}deg)`

  return (
    <section
      ref={seccion}
      style={{
        maxWidth: 1296,
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: 'clamp(64px, 8vw, 120px) clamp(20px, 4vw, 40px)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '44px 72px',
        alignItems: 'center',
      }}
    >
      <div data-in="1" style={{ flex: '1 1 560px', minWidth: 0, position: 'relative' }}>
        <svg
          role="img"
          aria-label="Medidor: con gastos con IVA menores a 56% de lo que cobras puede convenir el 7%; con más, suele convenir el IVA normal"
          viewBox="0 0 640 372"
          style={{ display: 'block', width: '100%', height: 'auto' }}
          fill="none"
        >
          <path d="M60 330A260 260 0 0 1 580 330" pathLength={100} stroke="var(--color-text)" strokeWidth={58}></path>
          <path
            d="M60 330A260 260 0 0 1 580 330"
            pathLength={100}
            stroke="var(--color-primary)"
            strokeWidth={58}
            strokeDasharray="56.25 100"
          ></path>
          <g className="aguja" style={{ transformOrigin: '320px 330px', transform: giroAguja }}>
            <path d="M320 330H122" stroke="var(--color-bg)" strokeWidth={18} strokeLinecap="round"></path>
            <path d="M320 330H122" stroke="var(--color-text)" strokeWidth={8} strokeLinecap="round"></path>
          </g>
          <circle cx="320" cy="330" r="22" fill="var(--color-text)"></circle>
        </svg>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 20,
            fontSize: 19,
            fontWeight: 500,
            lineHeight: 1.3,
            marginTop: 6,
          }}
        >
          <span style={{ maxWidth: 215 }}>Puede convenirte el 7%</span>
          <span style={{ maxWidth: 215, textAlign: 'right' }}>Suele convenir el IVA normal</span>
        </div>
      </div>
      <div data-in="1" style={{ flex: '1 1 400px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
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
          El equilibrio está en 56%.
        </h2>
        <p style={{ margin: 0, fontSize: 20, color: 'var(--color-text-muted)' }}>
          Con el 7% ya no restas el IVA de tus compras. Si tus gastos con IVA pasan de 56% de lo que cobras, deja de
          convenir.
        </p>
        <p aria-live="polite" style={{ margin: 0, fontSize: 22, fontWeight: 500 }}>
          {'En tu cálculo van en '}
          <span style={{ background: 'var(--color-primary)', borderRadius: '0.5em', padding: '0 0.35em' }}>
            {ratioTxt}
          </span>
        </p>
      </div>
    </section>
  )
}
