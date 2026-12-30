'use client'

import { useRef, useEffect, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/components/motion/motion-utils'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const PHRASES = [
  'Como dueño ves ventas, ',
  'marketing, clientes ',
  'y operación. ',
  'Además te toca ',
  'cuidar las finanzas ',
  'y perseguir a tu contador. ',
]

export function PhraseSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const phraseRef = useRef<HTMLDivElement>(null)
  const [clipProgress, setClipProgress] = useState(1)
  const [wordOpacities, setWordOpacities] = useState<number[]>(PHRASES.map(() => 1))
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (reduced || !sectionRef.current) return

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        if (!sectionRef.current || !phraseRef.current) return
        const vh = window.innerHeight
        const rect = sectionRef.current.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 1.15)))
        setClipProgress(p)

        const phraseRect = phraseRef.current.getBoundingClientRect()
        const phraseP = (vh * 0.72 - phraseRect.top) / (vh * 0.62)
        const count = PHRASES.length
        setWordOpacities(PHRASES.map((_, i) => (phraseP * count > i ? 1 : 0.18)))
      },
    })

    return () => st.kill()
  }, [reduced])

  const clipPath = reduced
    ? 'none'
    : `circle(${3 + clipProgress * 150}% at 72% 0%)`

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'var(--color-primary)',
        clipPath,
        WebkitClipPath: clipPath,
      }}
    >
      <div
        ref={phraseRef}
        style={{
          maxWidth: 'var(--content-width)',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: 'clamp(88px, 12vw, 180px) clamp(20px, 4vw, 40px)',
        }}
      >
        <p
          style={{
            margin: 0,
            fontWeight: 500,
            fontSize: 'clamp(34px, 5.2vw, 74px)',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            maxWidth: 1120,
          }}
        >
          {PHRASES.map((phrase, i) => (
            <span
              key={i}
              style={{
                opacity: wordOpacities[i],
                transition: reduced ? 'none' : 'opacity 0.5s',
              }}
            >
              {phrase}
            </span>
          ))}
          <span
            style={{
              display: 'table',
              color: 'var(--color-bg)',
              background: 'var(--color-text)',
              padding: '0.06em 0.3em 0.12em',
              marginTop: '0.35em',
              borderRadius: '0.7em',
              opacity: wordOpacities[wordOpacities.length - 1] ?? 1,
              transition: reduced ? 'none' : 'opacity 0.5s',
            }}
          >
            No tendría que ser así.
          </span>
        </p>
      </div>
    </section>
  )
}
