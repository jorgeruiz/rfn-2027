# Textos SEO — Landing 2027

**Generado por Constructor el 29 de diciembre de 2026**
**Cliente:** Respaldo Fiscal de Negocios

Este documento contiene los textos del sitio optimizados para SEO: meta titles, meta descriptions, headings H1/H2/H3, copy por sección y página. Usa estos textos directamente en el código — no escribas copy de relleno ni generes texto placeholder.

---

# Respaldo Fiscal de Negocios — SEO: Configuración Técnica Global

## Resumen para Code

Sitio de **Respaldo Fiscal de Negocios** (dominio `rfn.mx`), despacho contable y fiscal B2B con ubicación física en Monterrey, Nuevo León. Micrositio de tres páginas orientado a campañas de Google Ads 2027, con posible expansión a sitio completo. **Alerta:** los datos fiscales incluidos en copy deben revisarse al cierre de 2026, ya que aplican a ejercicio 2027. Este documento define los estándares técnicos SEO del sitio. Aplícalos globalmente. Los meta tags, schema por página y copy se generarán cuando se cree cada página en Brief 4.

---

## Schema Organization

Schema de tipo `LocalBusiness` (negocio con ubicación física en Monterrey). Colocar en el `<head>` del layout global o como script en la página principal.

```json
{
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "name": "Respaldo Fiscal de Negocios",
  "url": "https://rfn.mx",
  "logo": "https://rfn.mx/logo.png",
  "description": "Despacho contable y fiscal para empresas en Monterrey. Contabilidad mensual, planeación fiscal, nómina, auditoría y formalización empresarial desde la prevención.",
  "telephone": "+52-81-7770-8414",
  "email": "info@rfn.mx",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+52-81-7770-8414",
    "email": "info@rfn.mx",
    "contactType": "customer service",
    "availableLanguage": "Spanish"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Monterrey",
    "addressRegion": "Nuevo León",
    "addressCountry": "MX"
  },
  "areaServed": {
    "@type": "State",
    "name": "Nuevo León"
  },
  "founder": {
    "@type": "Person",
    "name": "Patricia Leal",
    "jobTitle": "Directora Fundadora"
  },
  "sameAs": [
    "[COMPLETAR: URL LinkedIn si existe]",
    "[COMPLETAR: URL Google Business Profile si existe]"
  ]
}
```

**Notas:**
- Se usa `AccountingService` (subtipo de `LocalBusiness`) porque el negocio es un despacho contable con sede física. Esto alinea con la indicación de schema en Brief 2.
- `street_address` y `postalCode` marcados como `[COMPLETAR]` — el cliente debe proporcionar dirección exacta.
- `sameAs` requiere URLs reales; dejar como placeholder hasta confirmar con el cliente.
- Schema `Service` y `FAQPage` van en las landings individuales, no aquí.

---

## Configuración técnica global

### Idioma y hreflang

Sitio monolingüe en español mexicano. No requiere hreflang.

### Canonical strategy

Cada página auto-referencia su propia URL canónica. No se prevén duplicados en el micrositio de tres páginas.

```
Patrón canónico: <link rel="canonical" href="https://rfn.mx/[slug-de-la-pagina]" />
Implementación en Next.js: metadata.alternates.canonical por página.
```

Páginas de confirmación de formulario (ej. `/gracias`) deben llevar `noindex, nofollow` y no incluir canonical.

### Robots

```
# robots.txt recomendado
User-agent: *
Allow: /

Disallow: /api/
Disallow: /gracias/
Disallow: /admin/

Sitemap: https://rfn.mx/sitemap.xml
```

**Notas:**
- `/gracias/` u otras páginas de confirmación de formulario: agregar `<meta name="robots" content="noindex, nofollow">` a nivel de página además del bloqueo en robots.txt.
- Si GTM expone rutas bajo `/gtm/`, evaluar si requieren bloqueo — el sitio actual ya usa GTM-T4MF5RB7; mantener ese ID al migrar.

### Open Graph — defaults globales

```
og:site_name:   Respaldo Fiscal de Negocios
og:type:        website
og:locale:      es_MX
og:image:       https://rfn.mx/og-default.jpg  (1200×630 — imagen genérica del sitio)
twitter:card:   summary_large_image
```

Cada página debe sobreescribir estos defaults con `og:title`, `og:description` y `og:image` propios al construirse en Brief 4.

---

## Sitemap.xml — estructura y reglas

Generación automática vía `app/sitemap.ts` (Next.js) conforme se crean las páginas. No se genera contenido aquí.

**Reglas de prioridad:**

| Tipo de página | `<priority>` | `<changefreq>` |
|---|---|---|
| Página principal (Home) | 1.0 | weekly |
| Landings de servicios / campañas | 0.8 | monthly |
| Páginas institucionales (Nosotros, Contacto) | 0.6 | monthly |
| Blog / artículos (si se activa en expansión futura) | 0.5 | weekly |
| Páginas legales (Aviso de privacidad) | 0.3 | yearly |

**Excluir del sitemap:**
- `/gracias/` y cualquier página de confirmación de formulario
- Rutas bajo `/api/`
- Cualquier página con `noindex`

---

## Convenciones de URLs y slugs

**Formato:**
- Minúsculas, sin acentos, sin caracteres especiales.
- Separador: guion medio (`-`), nunca guion bajo ni espacios.
- Máximo 3–5 palabras por slug.
- Español neutro; `/blog` y `/faqs` aceptables en ese formato.

**Ejemplos de referencia:**

| ✓ Correcto | ✗ Incorrecto |
|---|---|
| `/planeacion-fiscal` | `/planeaciónFiscal`, `/planeacion_fiscal` |
| `/regularizacion-fiscal` | `/Regularización-Fiscal` |
| `/contabilidad-empresas` | `/contabilidadEmpresas` |
| `/blog/titulo-del-articulo` | `/Blog/Título_Artículo` |

**Slugs sugeridos para las páginas del micrositio:**

> Basados en `page_structure` del Brief 1 y en las keywords con mayor intención comercial del listado de Brief 2. El micrositio es de tres páginas; se propone una estructura base que permite expansión.

| Página | Slug sugerido | Justificación |
|---|---|---|
| Home | `/` | Raíz — despacho contable Monterrey |
| Landing servicios generales | `/servicios-contables-monterrey` | Keyword: *contabilidad para empresas Monterrey* / *despacho contable Monterrey* |
| Landing regularización / planeación fiscal | `/planeacion-fiscal-empresas` | Keyword: *planeación fiscal para empresas México* / *regularización fiscal SAT empresas* |

**Nota:** Si Brief 4 define una tercera página con distinto foco (ej. auditoría, REPSE/construcción), actualizar esta tabla. Los slugs deben confirmarse contra el keyword final por página antes de publicar.

---

## Recomendaciones de implementación

### Meta tags — manejo global

- Nunca heredar el mismo `<title>` ni `<meta name="description">` en múltiples páginas.
- Patrón de title: `[Tema de la página] | Respaldo Fiscal de Negocios`
- Ejemplo: `Despacho Contable en Monterrey | Respaldo Fiscal de Negocios`
- En Next.js: usar `export const metadata` por página o `generateMetadata()` para rutas dinámicas.
- Límites: title 55–60 caracteres, description 150–160 caracteres.

### Indexación

- Verificar que producción no tenga `noindex` global heredado de staging — error frecuente en deploys de Vercel/Netlify.
- Configurar `robots` en `metadata` de Next.js para `/gracias/` y rutas de API.
- El GTM actual (`GTM-T4MF5RB7`) debe mantenerse activo en el nuevo sitio; confirmar con el cliente si el contenedor sigue vigente para 2027.

### Core Web Vitals

- **LCP:** la imagen hero debe usar `loading="eager"` o `fetchPriority="high"`. No aplicar lazy loading al primer elemento visible.
- **CLS:** todas las imágenes deben declarar `width` y `height` explícitos o usar `aspect-ratio` en CSS para evitar saltos de layout.
- **INP:** scripts de Google Ads y GTM deben cargarse con `defer` o mediante el script loader de Next.js (`strategy="afterInteractive"`).

### Restricciones legales aplicadas al SEO (Brief 2)

Estas restricciones aplican a cualquier texto que Code incluya por defecto en meta tags, structured data o atributos `alt`:

- No afirmar que adeudar impuestos bloquea automáticamente los sellos digitales.
- No garantizar que el sello no se restringirá.
- Regularización fiscal: siempre acompañar con "si cumples los requisitos".
- No mencionar porcentajes de IVA ni tasas reducidas en metadata global.