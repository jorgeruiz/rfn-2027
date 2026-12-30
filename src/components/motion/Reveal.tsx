'use client'

/**
 * Reveal — fade + slide on viewport enter, with optional stagger of children.
 *
 * Props:
 * - children: React.ReactNode
 * - direction: 'up'|'down'|'left'|'right' (default 'up')
 * - distance: number — px to slide (default 40)
 * - stagger: number — seconds between children (default 0, no stagger)
 * - duration: number — override in seconds
 * - ease: string — GSAP ease (default 'power2.out')
 * - delay: number — delay in seconds (default 0)
 * - className: string
 * - once: boolean — trigger only once (default true)
 * - as: keyof JSX.IntrinsicElements — wrapper element (default 'div')
 *
 * When to use: Section entrances, card grids, feature lists.
 * When NOT to use: Elements above the fold (they're already visible).
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getMotionDuration, prefersReducedMotion } from './motion-utils'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface RevealProps {
  children: React.ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  distance?: number
  stagger?: number
  duration?: number
  ease?: string
  delay?: number
  className?: string
  style?: React.CSSProperties
  once?: boolean
  as?: keyof React.JSX.IntrinsicElements
}

export function Reveal({
  children,
  direction = 'up',
  distance = 40,
  stagger = 0,
  duration,
  ease = 'power2.out',
  delay = 0,
  className,
  style,
  once = true,
  as: Tag = 'div',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return

      const dur = duration ?? getMotionDuration()
      const targets = stagger > 0 ? ref.current.children : ref.current

      const from: gsap.TweenVars = { autoAlpha: 0 }
      if (direction === 'up') from.y = distance
      else if (direction === 'down') from.y = -distance
      else if (direction === 'left') from.x = distance
      else if (direction === 'right') from.x = -distance

      gsap.from(targets, {
        ...from,
        duration: dur,
        ease,
        delay,
        stagger: stagger > 0 ? stagger : undefined,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once,
        },
      })
    },
    { scope: ref },
  )

  const Component = Tag as React.ElementType
  return (
    <Component ref={ref} className={className} style={style}>
      {children}
    </Component>
  )
}
