'use client'

/**
 * Counter — number that counts up from 0 when entering viewport.
 *
 * Props:
 * - value: number — target value
 * - prefix: string — text before number (e.g. '$')
 * - suffix: string — text after number (e.g. '%', '+')
 * - decimals: number — decimal places (default 0)
 * - duration: number — override in seconds (default: 2x --duration-max)
 * - ease: string — GSAP ease (default 'power2.out')
 * - className: string
 * - once: boolean (default true)
 *
 * When to use: Stats sections, KPIs, social proof numbers.
 * When NOT to use: Prices that must be exact on first paint (accessibility),
 *   numbers that change frequently.
 */

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getMotionDuration, prefersReducedMotion } from './motion-utils'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface CounterProps {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  duration?: number
  ease?: string
  className?: string
  once?: boolean
}

export function Counter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration,
  ease = 'power2.out',
  className,
  once = true,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = prefersReducedMotion()
  const [display, setDisplay] = useState(reduced ? value : 0)

  useGSAP(
    () => {
      if (!ref.current || reduced) return

      const dur = duration ?? getMotionDuration() * 2
      const obj = { val: 0 }

      gsap.to(obj, {
        val: value,
        duration: dur,
        ease,
        onUpdate: () => setDisplay(obj.val),
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once,
        },
      })
    },
    { scope: ref },
  )

  return (
    <span
      ref={ref}
      className={className}
      aria-label={`${prefix}${value.toFixed(decimals)}${suffix}`}
    >
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  )
}
