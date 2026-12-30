'use client'

/**
 * SplitHeadline — heading that reveals word-by-word or line-by-line with mask.
 *
 * Props:
 * - children: string — the headline text (must be a plain string)
 * - as: 'h1'|'h2'|'h3'|'h4' (default 'h2')
 * - split: 'words'|'lines' (default 'words')
 * - stagger: number — seconds between items (default 0.06)
 * - duration: number — override in seconds
 * - ease: string — GSAP ease (default 'power3.out')
 * - className: string
 * - once: boolean (default true)
 *
 * When to use: Hero headlines, section titles that need dramatic entrance.
 * When NOT to use: Body text, short labels, text that changes dynamically.
 *
 * Lines mode measures word positions after first render to detect natural
 * line breaks, then groups and animates by line. Words mode is instant.
 */

import { useRef, useState, useCallback } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getMotionDuration, prefersReducedMotion } from './motion-utils'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface SplitHeadlineProps {
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'h4'
  split?: 'words' | 'lines'
  stagger?: number
  duration?: number
  ease?: string
  className?: string
  once?: boolean
}

export function SplitHeadline({
  children,
  as: Tag = 'h2',
  split = 'words',
  stagger = 0.06,
  duration,
  ease = 'power3.out',
  className,
  once = true,
}: SplitHeadlineProps) {
  const containerRef = useRef<HTMLElement>(null)
  const words = children.split(/\s+/).filter(Boolean)
  const [lineGroups, setLineGroups] = useState<string[][] | null>(null)

  // Measure word positions to group into visual lines (lines mode only).
  // Uses a callback ref so measurement happens on first mount.
  const measureRef = useCallback(
    (node: HTMLElement | null) => {
      (containerRef as React.MutableRefObject<HTMLElement | null>).current = node
      if (!node || split !== 'lines') return

      const wordEls = node.querySelectorAll<HTMLSpanElement>('[data-sw]')
      if (wordEls.length === 0) return

      const groups: string[][] = []
      let current: string[] = []
      let lastTop = wordEls[0].offsetTop

      wordEls.forEach((el) => {
        if (el.offsetTop !== lastTop && current.length > 0) {
          groups.push(current)
          current = []
          lastTop = el.offsetTop
        }
        current.push(el.textContent ?? '')
      })
      if (current.length > 0) groups.push(current)
      setLineGroups(groups)
    },
    [split],
  )

  useGSAP(
    () => {
      if (!containerRef.current || prefersReducedMotion()) return
      if (split === 'lines' && !lineGroups) return

      const dur = duration ?? getMotionDuration()
      const inners = containerRef.current.querySelectorAll('[data-ri]')
      if (inners.length === 0) return

      gsap.set(inners, { yPercent: 110 })
      gsap.to(inners, {
        yPercent: 0,
        duration: dur,
        ease,
        stagger,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once,
        },
      })
    },
    { scope: containerRef, dependencies: [lineGroups, split] },
  )

  if (prefersReducedMotion()) {
    return <Tag className={className}>{children}</Tag>
  }

  // Lines mode after measurement: render grouped lines
  if (split === 'lines' && lineGroups) {
    return (
      <Tag ref={measureRef} className={className} aria-label={children}>
        {lineGroups.map((line, i) => (
          <span key={i} style={{ display: 'block', overflow: 'hidden' }}>
            <span data-ri style={{ display: 'block', willChange: 'transform' }}>
              {line.join(' ')}
            </span>
          </span>
        ))}
      </Tag>
    )
  }

  // Words mode — also the measurement pass for lines mode (hidden until measured)
  return (
    <Tag
      ref={measureRef}
      className={className}
      aria-label={children}
      style={split === 'lines' ? { visibility: 'hidden', position: 'relative' } : undefined}
    >
      {words.map((word, i) => (
        <span
          key={i}
          data-sw
          style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}
        >
          <span data-ri style={{ display: 'inline-block', willChange: 'transform' }}>
            {word}
          </span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </Tag>
  )
}
