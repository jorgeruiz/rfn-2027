/**
 * Shared utilities for motion components.
 * Reads CSS custom properties from tokens.css for consistent timing.
 *
 * tokens.css defines:
 *   --duration-max: 300ms;    (ceiling for all animations)
 *   --easing: cubic-bezier(…);  (for CSS transitions only)
 *
 * GSAP components read --duration-max converted to seconds.
 * GSAP eases use their own names (power2.out, etc.) — the CSS --easing
 * variable is for CSS transitions, not GSAP.
 */

/** Read --duration-max from tokens.css, convert to seconds for GSAP. */
export function getMotionDuration(fallbackSec = 0.6): number {
  if (typeof window === 'undefined') return fallbackSec
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--duration-max')
    .trim()
  if (!raw) return fallbackSec
  if (raw.endsWith('ms')) return parseFloat(raw) / 1000
  if (raw.endsWith('s')) return parseFloat(raw)
  return fallbackSec
}

/** Check if user prefers reduced motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
