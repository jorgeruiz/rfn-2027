# Estado del Sitio - Landing 2027

---

## Estado actual

**Última actualización:** 29 de diciembre de 2026
**Versión del sitio:** 1.0.0
**URL de producción:** Pendiente de deploy
**Repo:** https://github.com/jorgeruiz/rfn-2027.git
**Branch principal:** main

---

## Construcción inicial

**Fecha:** 29 de diciembre de 2026
**Stack:** Next.js 16.5.3 + Tailwind v4 + GSAP + Lenis + Vercel

---

## Features implementadas

- [x] Home completo con 8 secciones (hero, frase, navegación, calculadora, radar, servicios, fundadora, contacto)
- [x] Header sticky con anillo SVG de progreso de lectura
- [x] Hero con anillos orbitales giratorios, foto circular, etiquetas en órbita, parallax de cursor
- [x] Sección de frase que se enciende fragmento por fragmento con scroll (inundación circular)
- [x] 3 filas de navegación con hover fill desde cursor y flecha animada
- [x] Calculadora interactiva IVA normal vs 7% con anillos SVG, sliders, botones de ejemplo
- [x] Radar fiscal 2027 con dial SVG, aguja animada, acordeón de fechas, scroll-driven
- [x] 3 círculos de servicios que convergen con scroll, hover con relleno desde cursor
- [x] Foto de fundadora con clip-path lente que se abre con scroll, grayscale a color en hover
- [x] Formulario de contacto con inundación circular naranja, anillos decorativos, estado de envío
- [x] Footer con logo, teléfono, email, disclaimer
- [x] Efectos de scroll del prototipo en `src/components/efectos/Escena.tsx`, sin librerías
- [x] prefers-reduced-motion respetado en todos los componentes
- [x] skip-to-content link de accesibilidad
- [x] Schema.org AccountingService en JSON-LD
- [x] Metadata SEO completa (title, description, OG, Twitter Cards)
- [x] sitemap.ts y robots.ts
- [x] Fuente Outfit cargada con next/font
- [x] tokens.css como fuente de verdad del diseño
- [x] verify-design.sh pasa limpio
- [x] Auditoría completa con 0 fallos bloqueantes
- [x] Landings `/iva-7-resico` y `/ponte-al-dia-sat` completas

---

## Pendientes e issues conocidos

### Bloqueantes

- **CRM Click Society:** El kit del CRM (`docs/modulos/crm/kit/`) no fue incluido en el bundle. Se necesita para capturar leads del formulario de contacto, trackear clicks en teléfono/WhatsApp, y enviar datos al endpoint de Click Society. Sin esto, el formulario no guarda leads en producción.

### No bloqueantes

- **Imagen OG:** falta crear la imagen 1200x630 para compartir en redes.
- **Aviso de privacidad:** El link "Aviso de privacidad" en el formulario apunta a `#agenda`. Necesita su propia página antes de publicar.
- **GTM:** El contenedor GTM-T4MF5RB7 del sitio actual no está integrado. Confirmar con el cliente si sigue vigente para 2027.
- **Eventos de analytics:** `generate_lead`, `click_tel`, `calculadora_iva_uso` no están implementados (dependen del CRM/GTM).
- **Dirección física:** Schema.org no tiene `streetAddress` ni `postalCode` (el cliente debe proporcionar).

---

## Historial de cambios

### 29 dic 2026 - Corrección para igualar el prototipo

- Colores: `globals.css` redefinía cada token con su propio nombre y todos quedaban inválidos. Ahora viven solo en `tokens.css`.
- Títulos en peso 500, ancho de 1296px y texto base de 19px, como el prototipo.
- Secciones reconstruidas a partir de los HTML de `reference/`.
- Landings de IVA y Ponte al día construidas.
- Lenis y GSAP ya no se cargan en las páginas.

### 29 dic 2026 - Construcción inicial

**Cambios aplicados:**
- Home completo con todas las secciones del prototipo aprobado
- SEO técnico (metadata, Schema.org, sitemap, robots)
- Biblioteca de motion (GSAP + Lenis)
- Auditoría completa y correcciones mecánicas

**Aplicado por:** Claude Code / Click Society
