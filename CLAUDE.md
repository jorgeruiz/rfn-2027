# RFN 2027 - Respaldo Fiscal de Negocios

**Stack:** Next.js 16 + Tailwind v4 + GSAP + Lenis + Vercel
**Raíz del proyecto:** este directorio
**Repo:** https://github.com/jorgeruiz/rfn-2027.git

---

## Fuentes de verdad del diseño

1. **`tokens.css`** - variables CSS canónicas (color, type scale, radius, layout, motion). Estos valores son los UNICOS permitidos.
2. **`DESIGN.md`** - prohibiciones, tokens documentados, tipografía, densidad, motion budget, accesibilidad.
3. **`reference/`** - prototipo HTML aprobado y capturas. Referencia para composición y efectos.
4. **`reference/efectos.css`** - documentación de los efectos de firma y colores decorativos permitidos.

---

## Reglas del repo

- Correr `./verify-design.sh` antes de cada commit. Exit 1 = no commitear.
- Toda página nueva se registra en `docs/site-map.md` antes de cerrar.
- Toda sesión de cambios agrega entrada a `docs/site-state.md`.
- No dejar placeholders `[...]` ni bloques de instrucciones `>` en los docs.
- Las fuentes se cargan con `next/font/google` (Outfit + JetBrains Mono). No usar `<link>` a Google Fonts.
- Animaciones usan GSAP + ScrollTrigger + Lenis. No instalar framer-motion.
- Componentes de motion reutilizables están en `src/components/motion/` y documentados en `docs/motion-catalogo.md`.
- Solo animar `opacity` y `transform` (excepciones del prototipo documentadas en `verify-design.sh`).
- Respetar `prefers-reduced-motion` en todos los componentes interactivos.

---

## Documentos del proyecto

| Archivo | Contenido |
|---------|-----------|
| `docs/site-spec.md` | Stack, dependencias, componentes, decisiones de arquitectura |
| `docs/site-map.md` | Páginas y secciones con IDs para el sistema de cambios |
| `docs/site-state.md` | Estado actual, features, pendientes, historial de cambios |
| `docs/motion-catalogo.md` | Catálogo de componentes de motion con ejemplos |
| `docs/catalog-schemas.md` | Schemas de contenido (blog, landing pages, micrositios) |
| `docs/seo-textos.md` | Copy SEO del sitio |

---

## Pendientes bloqueantes

- **CRM Click Society:** Kit no incluido en el bundle (`docs/modulos/crm/kit/`). Sin él, el formulario no guarda leads.
