'use client'

/**
 * ParallaxMedia — image or video with vertical parallax on scroll.
 *
 * Props:
 * - src: string — image or video source
 * - alt: string — alt text (required for images)
 * - speed: number — parallax intensity, 0-1 range (default 0.3)
 * - className: string — applied to the outer clipping container
 * - video: boolean — render as <video> instead of <img> (default false)
 * - priority: boolean — set loading="eager" (default false)
 *
 * The container clips overflow; the media element is taller than the
 * container by (speed * 2 * 100)% to allow room for movement.
 *
 * When to use: Hero backgrounds, section dividers, visual storytelling.
 * When NOT to use: Content images that need exact positioning,
 *   images in carousels or grids where parallax would conflict.
 */

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './motion-utils'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface ParallaxMediaProps {
  src: string
  alt: string
  speed?: number
  className?: string
  video?: boolean
  priority?: boolean
}

export function ParallaxMedia({
  src,
  alt,
  speed = 0.3,
  className,
  video = false,
  priority = false,
}: ParallaxMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLImageElement & HTMLVideoElement>(null)

  useGSAP(
    () => {
      if (!containerRef.current || !mediaRef.current || prefersReducedMotion()) return

      const distance = containerRef.current.offsetHeight * speed

      gsap.fromTo(
        mediaRef.current,
        { y: -distance },
        {
          y: distance,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    },
    { scope: containerRef },
  )

  const reduced = prefersReducedMotion()
  const scale = reduced ? 1 : 1 + speed * 2

  const mediaStyle: React.CSSProperties = {
    width: '100%',
    height: `${scale * 100}%`,
    objectFit: 'cover',
    willChange: reduced ? 'auto' : 'transform',
  }

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ overflow: 'hidden', position: 'relative' }}
    >
      {video ? (
        <video
          ref={mediaRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          aria-label={alt}
          style={mediaStyle}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={mediaRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          style={mediaStyle}
        />
      )}
    </div>
  )
}
