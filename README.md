# Landing 2027

Sitio web de **Respaldo Fiscal de Negocios**.

**Stack:** Next.js + Vercel
**Generado con Constructor por [Click Society](https://clicksociety.com.mx) el 29 de diciembre de 2026**

---

## Documentación del proyecto

| Archivo | Descripción |
|---------|-------------|
| [`CLAUDE.md`](CLAUDE.md) | Instrucciones para Claude Code — leer primero |
| [`DESIGN.md`](DESIGN.md) | Sistema de diseño: tokens, tipografía, motion, restricciones |
| [`tokens.css`](tokens.css) | Variables CSS — fuente única de verdad para valores |
| [`docs/seo-textos.md`](docs/seo-textos.md) | Textos SEO estructurados por página |
| [`docs/site-spec.md`](docs/site-spec.md) | Especificación técnica del sitio (llena al construir) |
| [`docs/site-map.md`](docs/site-map.md) | Mapa de páginas y secciones (llena al construir) |
| [`docs/site-state.md`](docs/site-state.md) | Estado actual y historial de cambios |

---

## Inicio rápido

```bash
# Opción A — con create-next-app
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false

# Opción B — con MCP de Stitch (si el path es Stitch)
# Usar el MCP directamente desde Claude Code
```

Una vez creado el proyecto base, continúa con las instrucciones en `CLAUDE.md`.

### Dependencias de movimiento (GSAP + Lenis)

Si el bundle incluye `components/motion/`:

```bash
npm i gsap @gsap/react lenis
```

**NO instales `framer-motion`.** El sistema de movimiento usa GSAP con
ScrollTrigger y Lenis para smooth scroll. Ver `docs/motion-catalogo.md`.

---

## Gestión de cambios

Los cambios al sitio se solicitan a través del panel de Constructor. No abrir issues en este repo directamente — el sistema de seguimiento es Constructor.
