'use client'

/**
 * StickySection — section pinned during scroll with steps that advance via scrub.
 *
 * Props:
 * - children: React.ReactNode — each direct child with data-step="N" is a step
 * - height: string — total scroll distance (default '300vh')
 * - className: string — applied to the pinned viewport container
 *
 * Children should include data-step="0", data-step="1", etc.
 * Steps stack absolutely inside the pinned container. The first step starts
 * visible; subsequent steps fade in as the previous fades out.
 *
 * When to use: Process steps, timeline, feature showcases tied to scroll.
 * When NOT to use: Content that must be accessible without scrolling,
 *   mobile-first layouts where pinning feels broken.
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './motion-utils'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface StickySectionProps {
  children: React.ReactNode
  height?: string
  className?: string
}

export function StickySection({
  children,
  height = '300vh',
  className,
}: StickySectionProps) {
  const triggerRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!triggerRef.current || !pinRef.current || prefersReducedMotion()) return

      const steps = pinRef.current.querySelectorAll<HTMLElement>('[data-step]')
      if (steps.length < 2) return

      // All steps start hidden except the first
      gsap.set(Array.from(steps).slice(1), { autoAlpha: 0, y: 30 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: pinRef.current,
          scrub: 0.5,
          start: 'top top',
          end: `+=${triggerRef.current.offsetHeight}`,
        },
      })

      for (let i = 0; i < steps.length - 1; i++) {
        const label = `step${i}`
        tl.to(steps[i], { autoAlpha: 0, y: -30, duration: 0.4 }, label)
        tl.fromTo(
          steps[i + 1],
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 0.4 },
          `${label}+=0.1`,
        )
      }
    },
    { scope: triggerRef },
  )

  if (prefersReducedMotion()) {
    return <div className={className}>{children}</div>
  }

  return (
    <div ref={triggerRef} style={{ height }}>
      <div
        ref={pinRef}
        className={className}
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {children}
      </div>
    </div>
  )
}
