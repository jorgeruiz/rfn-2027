# Respaldo Fiscal de Negocios (RFN) · Landing 2027

**El prototipo de `reference/` manda.** Si algo de este documento difiere del prototipo en composición, color, tamaños o movimiento, se sigue el prototipo. Este archivo lo documenta.

## Idea central

El círculo del logo es el protagonista: representa la vigilancia. Cada sección usa un anillo que mide, señala o se abre. No se agregan otros motivos gráficos (ni tarjetas con sombra, ni degradados, ni íconos decorativos).

Mensaje de 3 segundos: RFN vigila tu situación fiscal y te avisa antes de que sea un problema.

## Colores (tokens)

| Token | Hex | Uso |
|---|---|---|
| `--color-bg` | `#FFFFFF` | Fondo base |
| `--color-surface` | `#F3F3F4` | Secciones alternas, calculadora |
| `--color-primary` | `#F79321` | Botones, anillos activos, bloques inundados |
| `--color-on-primary` | `#2B2B2D` | Texto sobre naranja. Nunca blanco sobre naranja: no cumple contraste |
| `--color-text` | `#2B2B2D` | Texto y líneas |
| `--color-text-muted` | `#55555A` | Texto secundario |
| `--color-border` | `#C9C9CC` | Divisores |
| `--color-ink` | `#2B2B2D` | Bloques oscuros (radar, hero de Ponte al día, pie) |
| `--color-on-ink` | `#FFFFFF` | Texto sobre oscuro |
| `--color-on-ink-muted` | `#D6D6D9` | Texto secundario sobre oscuro |
| `--color-primary-on-ink` | `#F9A84C` | Texto naranja sobre oscuro |
| `--color-primary-soft` | `#FBAF5C` | Anillos de fondo sobre naranja |
| `--color-heading-soft` | `#77777B` | Segunda línea del H1 de inicio |
| `--color-ring` | `#E4E4E6` | Pista de anillos sobre blanco |
| `--color-ring-hero` | `#ECECEE` | Pista de anillos del hero |
| `--color-ring-surface` | `#E1E1E4` | Pista de anillos sobre gris |
| `--color-ring-ink` | `#4A4A4E` | Pista de anillos sobre oscuro |
| `--color-card-gray` | `#D9D9DC` | Tarjeta RESICO y anillos de conceptos tachados |

El azul del logo anterior no se usa. El logo va en gris (encabezado) y en blanco (pie).

## Tipografía

Una sola familia: **Outfit** (300 a 700).

```ts
import { Outfit } from 'next/font/google'
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' })
```

| Uso | Tamaño | Peso | Interlineado | Tracking |
|---|---|---|---|---|
| H1 | `clamp(46px, 6vw, 84px)` | 500 | 0.98 | -0.04em |
| Título de contacto en inicio | `clamp(44px, 6.4vw, 92px)` | 500 | 0.96 | -0.045em |
| Título de contacto en landings | `clamp(42px, 5.6vw, 78px)` | 500 | 0.96 | -0.045em |
| Frase que se enciende | `clamp(34px, 5.2vw, 74px)` | 500 | 1.1 | -0.03em |
| H2 | `clamp(36px, 4.6vw, 64px)` | 500 | 1.02 | -0.035em |
| Título de tarjeta apilada | `clamp(34px, 4.4vw, 60px)` | 500 | 1 | -0.035em |
| Cifra dentro del anillo | `clamp(38px, 4.6vw, 64px)` | 600 | 1 | -0.04em |
| Contador de señales | `clamp(60px, 8vw, 112px)` | 600 | 0.9 | -0.05em |
| Texto | 19 a 21px | 400 | 1.45 a 1.5 | normal |
| Nota legal | 15px mínimo | 400 | 1.5 | normal |

Títulos con `text-wrap: balance`.

## Forma y espacio

- Botones en píldora: 62px de alto, radio 31px. Opciones: 46 a 50px de alto, radio completo.
- Formulario: tarjeta blanca con radio 28px. Tarjetas apiladas: radio 36px.
- Campos sin caja, solo línea inferior de 2px.
- Sin sombras. Divisores de 1px y línea superior de 2px en listas.
- Contenedor de 1216px útiles (1296px con márgenes). Secciones con `clamp(64px, 8vw, 120px)` arriba y abajo.
- Fotos en escala de grises; toman color al pasar el cursor.

## Firma de movimiento

Curva única: `cubic-bezier(.16, 1, .3, 1)`. Se permiten propiedades extra además de opacity y transform: `clip-path`, `stroke-dasharray`, `stroke`, `stroke-width`, `background-size`, `grid-template-rows`, `filter`, `border-color` y `color`. El CSS exacto está en `reference/efectos.css`.

1. **Relleno desde el cursor** (botones, opciones, filas, círculos de servicio): un círculo nace en el punto por donde entra el cursor y llena el elemento. 700ms. Capa detrás del texto.
2. **Inundación circular** (frase naranja, radar, contacto): la sección se revela con `clip-path: circle()`, ligada al scroll. Origen horizontal distinto por sección.
3. **Frase que se enciende**: los fragmentos pasan de opacidad 0.18 a 1 conforme avanza el scroll. 500ms por fragmento.
4. **Anillos del hero de inicio**: tres arcos giran en continuo (26s, 38s en reversa, 18s) y cuatro etiquetas orbitan en 80s sin inclinarse. El conjunto sigue al cursor con un desplazamiento máximo de 13px.
5. **Calculadora**: dos anillos concéntricos cambian de longitud en 800ms y la cifra central cuenta hasta el nuevo valor en 600ms.
6. **Medidor del 56%**: la aguja parte de 0 al entrar en pantalla y gira hasta la proporción gastos / cobros. 1200ms.
7. **Radar del año**: el scroll recorre las cinco fechas. Si la persona pasa el cursor, enfoca o hace clic en una, el control pasa a ella.
8. **Círculos de servicios**: arrancan encimados y se separan con el scroll. Solo arriba de 1100px de ancho.
9. **Foto que se abre**: la foto de Patricia Leal crece desde un círculo hasta ocupar el ancho completo.
10. **Tarjetas apiladas** (IVA): `position: sticky` con 20px de escalón entre una y otra.
11. **Anillo de señales** (Ponte al día): cada opción marcada enciende y engrosa su tramo.
12. **Tachado**: la línea naranja cruza Multas, Recargos y Gastos de ejecución con el scroll, por detrás del texto.
13. **Pasos 1, 2 y 3**: el anillo se llena a 33%, 66% y 100% al entrar. 1500ms.
14. **Avance de lectura**: el anillo del menú se llena según el scroll de la página.

Reglas:
- Con `prefers-reduced-motion: reduce`, la página se muestra en su estado final, sin giros ni transiciones.
- El contenido se entrega visible desde el servidor. Los estados ocultos se activan solo cuando el script ya corre; sin JavaScript se lee completa.
- El hero no espera a las animaciones para pintar el H1.

## Celular

- Menú reducido a logo y Agenda.
- Los hovers no aplican; los anillos, la inundación y las frases sí.
- Los círculos de servicio van uno debajo de otro.

## Accesibilidad

- Contraste mínimo 4.5:1. Texto naranja sobre blanco no se usa.
- Foco visible: contorno de 3px con halo blanco.
- Resultado de la calculadora y mensaje de señales con `aria-live="polite"`.
- Opciones como `button` con `aria-pressed`; fechas del radar con `aria-expanded`.
- Áreas táctiles de 44px o más.

## Textos fiscales: reglas del cliente

- Nunca decir "paga 7% en lugar de 16%". Al cliente final se le sigue cobrando el IVA normal.
- Nunca decir que deber impuestos bloquea los sellos por sí solo.
- Nunca garantizar que el sello no se restringirá.
- La regularización siempre lleva "si cumples los requisitos". El impuesto y su actualización sí se pagan.
- No usar la promesa de cero multas ni los testimonios de la landing anterior.

## Reglas de implementación

- Los tokens viven solo en `tokens.css` (`@theme static`). No repetirlos en `globals.css`: `--color-x: var(--color-x)` se llama a sí mismo y deja el sitio sin color.
- Los efectos están en `src/app/globals.css` y `src/components/efectos/Escena.tsx`.
- Antes de cada commit corre `./verify-design.sh`.
