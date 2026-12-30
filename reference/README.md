# Prototipo aprobado · RFN Landing 2027

| Archivo | Ruta del sitio | Campaña |
|---|---|---|
| `inicio.html` | `/` | 3. Un despacho que te respalda |
| `iva-7-resico.html` | `/iva-7-resico` | 1. ¿Te conviene el IVA al 7%? |
| `ponte-al-dia-sat.html` | `/ponte-al-dia-sat` | 2. Ponte al día con el SAT |

- `efectos.css`: efectos de firma con nombres de token y la lógica de scroll explicada.
- `capturas/`: vista de cada página en computadora y celular. Son de una revisión previa: el tachado ya va detrás del texto y los anillos del bloque de contacto van más abajo. Vale el HTML.

## Cómo leerlo

- **El prototipo manda** en composición, color, tamaños y movimiento. `DESIGN.md` lo documenta.
- Tradúcelo a componentes React / Next.js. **No copies el runtime** (`support.js`, `<x-dc>`, `<helmet>`, `<sc-for>`, `<sc-if>`, la clase `DCLogic`). Los HTML son código fuente de referencia: sin ese runtime no se ven completos en el navegador.
- `renderVals()` tiene la lógica de cada interacción: calculadora, medidor, radar y señales. `mide()` tiene los cálculos de scroll. Pásalos a GSAP ScrollTrigger conservando rangos, duraciones y curva.
- Las imágenes apuntan a `/media/img/...` (carpeta `public/media/img`). Sírvelas con `next/image`.
- En constructor-import.json algunas frases van reescritas porque Constructor confunde cierta palabra con un pendiente. El texto exacto es el del HTML.

## Componentes compartidos

Encabezado con anillo de avance, botón con relleno desde el cursor, sección con inundación circular, frase que se enciende, anillo SVG, preguntas frecuentes, formulario de contacto y pie.

## Cálculos

**Calculadora de IVA**
- IVA normal = 16% × (cobros − gastos con IVA). Si es negativo, se muestra como saldo a favor.
- Opción 7% = 7% × cobros.
- Punto de equilibrio: gastos = 56.25% de los cobros.
- No considera retenciones. La nota que lo dice es obligatoria.

**Días que faltan**: calcúlalos con la fecha de `America/Monterrey` en el cliente, no en el build, para que no se congelen.

## Formulario y medición

- Campos: nombre, teléfono y motivo. En cada landing el motivo ya viene elegido.
- En el prototipo el envío es una demostración. En producción debe guardar el lead, avisar a RFN y conservar los UTM y el `gclid`.
- Eventos: `generate_lead` al enviar con éxito, `click_tel` en cada enlace de teléfono, `calculadora_iva_uso` y `senales_sat_uso`.
- El sitio actual usa el contenedor GTM-T4MF5RB7. Sus conversiones no registran y su botón de llamar marca un número de prueba: prueba ambos antes de pautar.
- "Aviso de privacidad" necesita su página antes de publicar.
