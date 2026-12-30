'use client'

/**
 * SmoothScroll — Lenis smooth scroll provider synced with GSAP ScrollTrigger.
 *
 * Props:
 * - children: React.ReactNode
 *
 * Usage: Wrap the root layout's {children} with <SmoothScroll>.
 * When to use: Every project that uses GSAP motion components.
 * When NOT to use: Projects with motion budget "none" or "css-only".
 *
 * Respects prefers-reduced-motion: when active, Lenis is not initialized
 * and native scroll behavior is preserved.
 */

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './motion-utils'

gsap.registerPlugin(ScrollTrigger)

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis()

    lenis.on('scroll', ScrollTrigger.update)

    function raf(time: number) {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
