'use client'

import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import { Reveal } from '@/components/motion/Reveal'
import { prefersReducedMotion } from '@/components/motion/motion-utils'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function Founder() {
  const lensRef = useRef<HTMLDivElement>(null)
  const [clipP, setClipP] = useState(1)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (reduced || !lensRef.current) return

    const st = ScrollTrigger.create({
      trigger: lensRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: () => {
        if (!lensRef.current) return
        const vh = window.innerHeight
        const rect = lensRef.current.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.9)))
        setClipP(p)
      },
    })

    return () => st.kill()
  }, [reduced])

  const clipPath = reduced ? 'none' : `circle(${14 + clipP * 60}% at 50% 50%)`

  return (
    <section>
      <div
        ref={lensRef}
        style={{ height: 'clamp(340px, 46vw, 640px)' }}
      >
        <div
          style={{
            height: '100%',
            overflow: 'hidden',
            clipPath,
            WebkitClipPath: clipPath,
          }}
        >
          <Image
            src="/media/img/patricia-leal-rfn.jpg"
            alt="Patricia Leal en una reunión de trabajo frente a una tableta"
            fill
            sizes="100vw"
            className="founder-photo"
            style={{
              objectFit: 'cover',
              objectPosition: '50% 35%',
              filter: 'grayscale(1)',
              transition: 'filter 0.8s, transform 1.2s cubic-bezier(.16,1,.3,1)',
            }}
          />
        </div>
      </div>
      <div
        style={{
          maxWidth: 'var(--content-width)',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding:
            'clamp(44px, 5vw, 72px) clamp(20px, 4vw, 40px) clamp(72px, 9vw, 130px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '28px 72px',
          alignItems: 'flex-end',
        }}
      >
        <Reveal
          as="blockquote"
          style={{
            margin: 0,
            flex: '2 1 520px',
            fontWeight: 500,
            fontSize: 'clamp(30px, 3.8vw, 52px)',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            textWrap: 'balance',
          }}
        >
          &ldquo;Trabajamos incansablemente para brindarte la tranquilidad que
          buscas.&rdquo;
        </Reveal>
        <Reveal
          as="p"
          style={{
            margin: 0,
            flex: '1 1 260px',
            fontSize: 19,
          }}
        >
          <strong style={{ fontWeight: 600 }}>Patricia Leal</strong>
          <br />
          Directora Fundadora
          <br />
          <span style={{ color: 'var(--color-text-muted)' }}>
            Más de 30 años de experiencia
          </span>
        </Reveal>
      </div>

      <style>{`
        .founder-photo:hover {
          filter: grayscale(0) !important;
          transform: scale(1.05);
        }
        @media (prefers-reduced-motion: reduce) {
          .founder-photo { transition: none !important; }
        }
      `}</style>
    </section>
  )
}
