# DESIGN.md — Sistema de diseno

## Prohibiciones

- NO uses colores hex fuera de los 7 tokens declarados + #DC2626 (error)
- NO uses clases font-* de Tailwind. Usa var(--font-heading), var(--font-body), var(--font-mono)
- NO uses clases text-* de Tailwind para font-size. Usa var(--text-base), var(--text-lg), etc.
- NO uses rounded-* de Tailwind. Usa exclusivamente rounded-[var(--radius)]
- NO uses clases shadow-* de Tailwind. Este sistema no tiene sombras
- NO animes propiedades fuera de: opacity, transform
- NO uses glassmorphism, backdrop-blur, ni efectos de transparencia con blur

---

## Verificacion

Antes de cada commit:

```bash
./verify-design.sh
```

Exit 1 = no commitear. Corrige cada violacion.

---

## Tokens de color

| Token | Hex | Uso |
|-------|-----|-----|
| --color-bg | #FFFFFF | Fondo de pagina |
| --color-surface | #F3F3F4 | Tarjetas, contenedores |
| --color-primary | #F79321 | CTAs, links, acento |
| --color-on-primary | #2B2B2D | Texto sobre primary |
| --color-text | #2B2B2D | Texto principal |
| --color-text-muted | #55555A | Texto secundario |
| --color-border | #C9C9CC | Bordes, dividers |
| --color-error | #DC2626 | Validacion de formularios |

No hay toggle light/dark. Si necesitas un tono intermedio, usa `color-mix()` sobre un token existente.

---

## Tipografia

| Rol | Familia | Variable |
|-----|---------|----------|
| Headings | Outfit (700, tracking -0.02em) | --font-heading |
| Body | Outfit | --font-body |
| Mono | JetBrains Mono | --font-mono |

### Escala tipografica

| Step | Variable | Size |
|------|----------|------|
| xs | --text-xs | 0.64rem |
| sm | --text-sm | 0.8rem |
| base | --text-base | 1rem |
| lg | --text-lg | 1.25rem |
| xl | --text-xl | 1.563rem |
| 2xl | --text-2xl | 1.953rem |
| 3xl | --text-3xl | 2.5rem |
| 4xl | --text-4xl | 3.5rem |

Base: 16px. Ratio: 1.25 (hasta 2xl). 3xl y 4xl son valores fijos.

### Carga de fuentes

Importa EXACTAMENTE estas fuentes en `app/layout.tsx`:

```ts
import { Inter, JetBrains_Mono } from 'next/font/google'

const heading = Inter({ subsets: ['latin'], weight: ['700'], variable: '--font-heading' })
const body = Inter({ subsets: ['latin'], variable: '--font-body' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })
```

Aplica las variables en `<html className={`${heading.variable} ${body.variable} ${mono.variable}`}>`.

---

## Forma

- **Border radius:** 24px (`var(--radius)`)
- **Border width:** 2px (`var(--border-width)`)
- **Shadows:** none — sin sombras en ningun componente
- **Glass:** no — sin glassmorphism

---

## Densidad y espaciado

- **Escala:** normal
- **--spacing:** 0.25rem (fijo, Tailwind v4 default — NO modificar)
- **--section-y:** 5rem (padding vertical de secciones)
- **--gutter:** 1.5rem (gap de grids)
- **--content-width:** 1216px (max-width del contenido)
- **Ritmo vertical:** generous

`p-4`, `gap-6`, etc. siguen funcionando con --spacing default.
Solo --section-y y --gutter reflejan la densidad elegida.

---

## Motion

**Budget:** framer
**Propiedades permitidas:** opacity, transform
**Duracion maxima:** 400ms
**Easing:** `cubic-bezier(0.16, 1, 0.3, 1)`
**Libreria:** framer-motion permitido.
**prefers-reduced-motion:** respetar. Desactivar animaciones si el usuario lo pide.

---

## Accesibilidad

- **Contraste minimo:** 4.5:1 (WCAG AA)
- **Focus visible:** obligatorio en todos los interactivos
- **Skip links:** incluir skip-to-content