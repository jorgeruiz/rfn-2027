'use client'

import type React from 'react'
import { useState } from 'react'

interface Props {
  titulo: string
  texto: string
  boton: string
  /** El primero es el que aparece elegido */
  motivos: string[]
  /** Version del inicio: titulo mas grande */
  principal?: boolean
}

export function Contact({ titulo, texto, boton, motivos, principal = false }: Props) {
  const [enviado, setEnviado] = useState(false)
  const pendiente = !enviado
  const fondoAnillos = principal ? '-88%' : '-135%'
  const tamanoTitulo = principal ? 'clamp(44px, 6.4vw, 92px)' : 'clamp(42px, 5.6vw, 78px)'

  // PENDIENTE ANTES DE PUBLICAR: conectar al CRM. Hoy solo muestra la confirmacion, no guarda el contacto.
  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setEnviado(true)
  }

  return (
    <section
      id="agenda"
      data-s="1.1"
      className="inunda"
      style={
        {
          '--cx': '50%',
          background: 'var(--color-primary)',
          position: 'relative',
          overflow: 'hidden',
          scrollMarginTop: 60,
        } as React.CSSProperties
      }
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 1000"
        style={{
          position: 'absolute',
          left: '-34%',
          bottom: fondoAnillos,
          width: '74%',
          height: 'auto',
          overflow: 'visible',
        }}
        fill="none"
        strokeWidth={16}
      >
        <circle cx="500" cy="500" r="490" stroke="var(--color-primary-soft)"></circle>
        <circle cx="500" cy="500" r="400" stroke="var(--color-primary-soft)"></circle>
        <circle cx="500" cy="500" r="310" stroke="var(--color-primary-soft)"></circle>
        <g className="giro">
          <circle cx="500" cy="500" r="490" stroke="var(--color-bg)" pathLength={100} strokeDasharray="16 84"></circle>
        </g>
        <g className="giro b">
          <circle
            cx="500"
            cy="500"
            r="400"
            stroke="var(--color-text)"
            pathLength={100}
            strokeDasharray="10 90"
          ></circle>
        </g>
      </svg>
      <div
        style={{
          maxWidth: 1296,
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: 'clamp(72px, 9vw, 130px) clamp(20px, 4vw, 40px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '48px 80px',
          position: 'relative',
        }}
      >
        <div style={{ flex: '1 1 460px', minWidth: 0 }}>
          <h2
            style={{
              margin: '0 0 20px',
              fontWeight: 500,
              fontSize: tamanoTitulo,
              textWrap: principal ? undefined : 'balance',
              lineHeight: 0.96,
              letterSpacing: '-0.045em',
            }}
          >
            {titulo}
          </h2>
          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.35 }}>{texto}</p>
        </div>
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          {pendiente && (
            <form
              onSubmit={enviar}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 22,
                background: 'var(--color-bg)',
                borderRadius: 28,
                padding: 'clamp(24px, 3vw, 40px)',
              }}
            >
              <label style={{ fontWeight: 500, fontSize: 17 }}>
                Nombre
                <input
                  type="text"
                  name="nombre"
                  autoComplete="name"
                  required
                  style={{
                    display: 'block',
                    font: 'inherit',
                    fontWeight: 400,
                    fontSize: 22,
                    height: 50,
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
              </label>
              <label style={{ fontWeight: 500, fontSize: 17 }}>
                Teléfono
                <input
                  type="tel"
                  name="telefono"
                  autoComplete="tel"
                  required
                  style={{
                    display: 'block',
                    font: 'inherit',
                    fontWeight: 400,
                    fontSize: 22,
                    height: 50,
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
              </label>
              <label style={{ fontWeight: 500, fontSize: 17 }}>
                ¿Qué quieres revisar?
                <select
                  name="motivo"
                  style={{
                    display: 'block',
                    font: 'inherit',
                    fontWeight: 400,
                    fontSize: 20,
                    height: 50,
                    boxSizing: 'border-box',
                    width: '100%',
                    padding: 0,
                    border: 0,
                    borderBottom: '2px solid var(--color-text)',
                    borderRadius: 0,
                    background: 'var(--color-bg)',
                    color: 'var(--color-text)',
                  }}
                >
                  {motivos.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="bt"
                data-h="1"
                style={
                  {
                    '--f': 'var(--color-primary)',
                    '--t': 'var(--color-text)',
                    font: 'inherit',
                    fontWeight: 600,
                    fontSize: 20,
                    minHeight: 62,
                    border: 0,
                    borderRadius: 31,
                    background: 'var(--color-ink)',
                    color: 'var(--color-on-ink)',
                    cursor: 'pointer',
                  } as React.CSSProperties
                }
              >
                {boton}
              </button>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--color-text-muted)' }}>
                {'Usamos tus datos solo para contactarte. '}
                <a href="#agenda">Aviso de privacidad</a>
              </p>
            </form>
          )}
          {enviado && (
            <div
              role="status"
              className="abre"
              style={{ background: 'var(--color-bg)', borderRadius: 28, padding: '48px 40px' }}
            >
              <p
                style={{ margin: '0 0 10px', fontWeight: 600, fontSize: 36, lineHeight: 1.1, letterSpacing: '-0.03em' }}
              >
                Recibimos tus datos.
              </p>
              <p style={{ margin: 0, fontSize: 20 }}>Te llamamos para agendar.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
