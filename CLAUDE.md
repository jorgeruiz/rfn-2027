# RFN 2027 - Respaldo Fiscal de Negocios

**Stack:** Next.js 16 + Tailwind v4 + Vercel
**Raíz del proyecto:** este directorio
**Repo:** https://github.com/jorgeruiz/rfn-2027.git

---

## Fuentes de verdad del diseño

1. **`reference/`** - prototipo aprobado. Manda en composición, textos, colores, tamaños y animaciones.
2. **`DESIGN.md`** - documenta el prototipo.
3. **`tokens.css`** - único lugar donde se definen los tokens. No repetirlos en `globals.css`.

---

## Reglas del repo

- Correr `./verify-design.sh` antes de cada commit. Exit 1 = no commitear.
- Toda página nueva se registra en `docs/site-map.md` antes de cerrar.
- Toda sesión de cambios agrega entrada a `docs/site-state.md`.
- No dejar placeholders `[...]` ni bloques de instrucciones `>` en los docs.
- Las fuentes se cargan con `next/font/google` (Outfit). No usar `<link>` a Google Fonts.
- Efectos: `src/components/efectos/Escena.tsx` (scroll y cursor) y `src/app/globals.css`. No agregar librerías de animación.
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
