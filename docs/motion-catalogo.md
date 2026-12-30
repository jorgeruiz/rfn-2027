# Catalogo de movimiento

Componentes pre-construidos en `components/motion/`. Usa estos en vez de
escribir animaciones desde cero. Si necesitas un patron que no existe,
crea un componente nuevo en esta misma carpeta y agregalo a esta tabla.

## Dependencias

**Libreria:** GSAP + Lenis (NO framer-motion).

```bash
npm i gsap @gsap/react lenis
```

> No instales `framer-motion`. Todo el sistema de movimiento usa GSAP
> con ScrollTrigger y Lenis para smooth scroll. Mezclar librerias de
> animacion causa conflictos de scroll y duplica el bundle.

## Patrones

| ID | Componente | Que hace | Cuando usarlo | Cuando NO usarlo |
|----|-----------|----------|---------------|------------------|
| `smooth-scroll` | `SmoothScroll` | Scroll suave con Lenis, sincronizado con ScrollTrigger | Siempre — envuelve el layout | Budget none/css-only |
| `reveal` | `Reveal` | Fade + slide al entrar en viewport, stagger opcional | Secciones, cards, listas, grids | Contenido above the fold (ya visible) |
| `split-headline` | `SplitHeadline` | Titulo que entra por palabras o lineas con mascara | Hero headlines, titulos de seccion dramaticos | Body text, labels cortos, texto dinamico |
| `counter` | `Counter` | Numero que cuenta de 0 al target al entrar | Stats, KPIs, social proof | Precios exactos, numeros que cambian frecuente |
| `sticky-section` | `StickySection` | Seccion fijada (pin) con pasos que avanzan con scroll | Procesos, timelines, feature showcases | Mobile-first donde pin se rompe, contenido sin scroll |
| `parallax-media` | `ParallaxMedia` | Imagen/video con parallax vertical | Heroes, divisores, storytelling visual | Imagenes en grids/carruseles, posicion exacta requerida |

## Reglas

1. **Solo transform y opacity.** Ningun componente anima layout (width, height,
   top, left, margin, padding). Esto evita layout thrashing.
2. **prefers-reduced-motion.** Todos los componentes detectan la preferencia
   y renderizan el estado final sin animacion.
3. **Timing desde tokens.** Los componentes leen `--duration-max` de `tokens.css`.
   Para cambiar el caracter del movimiento, cambia el token — no hardcodees
   duraciones en cada componente.
4. **No reescribir, extender.** Si un patron no existe, crea un componente
   nuevo en `components/motion/` y agrega la fila a esta tabla. No reemplaces
   un componente existente por CSS o framer-motion inline.
5. **SmoothScroll en el layout.** Sin el, ScrollTrigger no sincroniza con
   Lenis y los efectos de scroll se sienten rotos.

## Ejemplo de uso

```tsx
// layout.tsx
import { SmoothScroll } from '@/components/motion/SmoothScroll'

export default function Layout({ children }) {
  return <SmoothScroll>{children}</SmoothScroll>
}
```

```tsx
// En una seccion:
import { Reveal } from '@/components/motion/Reveal'
import { SplitHeadline } from '@/components/motion/SplitHeadline'
import { Counter } from '@/components/motion/Counter'

<Reveal>
  <SplitHeadline as="h2">Titulo que se revela</SplitHeadline>
</Reveal>

<Reveal stagger={0.1}>
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
</Reveal>

<Counter value={150} suffix="+" />
```

```tsx
// Hero con parallax:
import { ParallaxMedia } from '@/components/motion/ParallaxMedia'

<ParallaxMedia src="/images/hero.webp" alt="..." speed={0.3} priority />
```

```tsx
// Seccion sticky con pasos:
import { StickySection } from '@/components/motion/StickySection'

<StickySection height="400vh">
  <div data-step="0">Paso 1: ...</div>
  <div data-step="1">Paso 2: ...</div>
  <div data-step="2">Paso 3: ...</div>
</StickySection>
```
