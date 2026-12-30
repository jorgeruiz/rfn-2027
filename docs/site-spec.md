# Especificación Técnica del Sitio - Landing 2027

**Última actualización:** 29 de diciembre de 2026
**Construido por:** Claude Code / Click Society

---

## Stack

**Framework:** Next.js 16.5.3
**Node:** 24.14.0
**Package manager:** npm
**Deploy:** Vercel

**Dependencias principales:**

| Paquete | Versión | Propósito |
|---------|---------|-----------|
| next | 16.5.3 | Framework principal |
| react | 19.3.1 | UI |
| react-dom | 19.3.1 | DOM rendering |
| tailwindcss | 4.3.3 | Estilos (Tailwind v4 con @theme) |
| gsap | ^3.15.1 | Animaciones scroll-driven y timeline |
| @gsap/react | ^2.1.2 | Hook useGSAP para React |
| lenis | ^1.3.32 | Smooth scroll sincronizado con ScrollTrigger |
| typescript | ^5 | Tipado |

---

## Design System

**Fuentes de verdad del diseño:**
- `DESIGN.md` - prohibiciones, tokens documentados, tipografía, motion budget
- `tokens.css` - variables CSS canónicas (color, type scale, radius, layout, motion)

Los tokens no se duplican aquí. Consultar `tokens.css` para valores exactos.

**Tipografías:**
- Headings: Outfit, 700
- Body: Outfit, 400
- Mono: JetBrains Mono

**Breakpoints:**
- Mobile: < 640px (nav colapsa a hamburguesa)
- Desktop: >= 640px

---

## Componentes clave

| Componente | Ruta | Descripción |
|-----------|------|-------------|
| Layout raíz | `src/app/layout.tsx` | Fuentes, SmoothScroll, JsonLd, skip-link |
| Header | `src/components/sections/Header.tsx` | Sticky nav con anillo SVG de progreso de lectura |
| Hero | `src/components/sections/Hero.tsx` | H1 animado, anillos SVG orbitales con foto, parallax de cursor |
| PhraseSection | `src/components/sections/PhraseSection.tsx` | Frase que se enciende fragmento por fragmento con scroll, inundación circular |
| WhatBringsYou | `src/components/sections/WhatBringsYou.tsx` | 3 filas tipo link con hover fill desde cursor |
| Calculator | `src/components/sections/Calculator.tsx` | Calculadora interactiva IVA normal vs 7% con anillos SVG |
| FiscalRadar | `src/components/sections/FiscalRadar.tsx` | Radar fiscal 2027 con dial SVG, aguja animada, acordeón de fechas |
| Services | `src/components/sections/Services.tsx` | 3 círculos de servicios que convergen con scroll |
| Founder | `src/components/sections/Founder.tsx` | Foto con clip-path lente + blockquote de Patricia Leal |
| Contact | `src/components/sections/Contact.tsx` | Formulario con inundación naranja y anillos decorativos |
| Footer | `src/components/sections/Footer.tsx` | Logo blanco, teléfono, email, disclaimer |
| JsonLd | `src/components/JsonLd.tsx` | Schema.org AccountingService |
| SmoothScroll | `src/components/motion/SmoothScroll.tsx` | Lenis + ScrollTrigger sync |
| Reveal | `src/components/motion/Reveal.tsx` | Fade + slide al entrar en viewport (GSAP) |

**Biblioteca de motion** (documentada en `docs/motion-catalogo.md`, disponible para futuras páginas):
- Counter, ParallaxMedia, SplitHeadline, StickySection

---

## Estructura de páginas

| Ruta | Archivo | Descripción |
|------|---------|-------------|
| `/` | `src/app/page.tsx` | Página de inicio (home) |
| `/iva-7-resico` | `src/app/iva-7-resico/page.tsx` | Placeholder, redirige a home |
| `/ponte-al-dia-sat` | `src/app/ponte-al-dia-sat/page.tsx` | Placeholder, redirige a home |

---

## Decisiones de arquitectura

- **GSAP en vez de framer-motion:** El prototipo aprobado usa animaciones scroll-driven complejas (inundación circular, convergencia de círculos, frase que se enciende). GSAP + ScrollTrigger + Lenis es la implementación exacta del prototipo. Los componentes de motion pre-construidos en el bundle ya usan GSAP.
- **Inline styles en vez de Tailwind classes:** Los componentes replican fielmente la composición del prototipo HTML aprobado (`reference/inicio.html`). Los estilos inline mantienen paridad 1:1 con el prototipo y usan CSS custom properties de tokens.css.
- **Colores decorativos fuera de tokens:** Los colores de SVGs decorativos (anillos, fondos de secciones oscuras) están documentados en `reference/efectos.css` y permitidos en `verify-design.sh`.
- **Fechas computadas en cliente:** El radar fiscal calcula "Faltan X días" en un useEffect (no en el render server) para evitar errores de prerendering con `new Date()`.

---

## Notas para mantenimiento

- Correr `./verify-design.sh` antes de cada commit. Exit 1 = no commitear.
- Las fuentes se cargan con `next/font/google` (Outfit + JetBrains Mono). No usar `<link>` a Google Fonts.
- El prototipo aprobado está en `reference/inicio.html`. Es la referencia de composición.
- Los efectos de firma del prototipo están documentados en `reference/efectos.css`.
- El CRM de Click Society está pendiente de instalación (kit no incluido en el bundle).
