import type { Metadata } from 'next'
import { Escena } from '@/components/efectos/Escena'
import { IvaProvider } from '@/components/efectos/IvaProvider'
import { Header } from '@/components/sections/Header'
import { IvaHero } from '@/components/sections/IvaHero'
import { PhraseSection } from '@/components/sections/PhraseSection'
import { IvaMedidor } from '@/components/sections/IvaMedidor'
import { IvaCartas } from '@/components/sections/IvaCartas'
import { Faq } from '@/components/sections/Faq'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'IVA al 7% en RESICO 2027: ¿te conviene? | RFN',
  description:
    'Calcula si la opción de IVA al 7% para RESICO te conviene en 2027. Hacemos cuentas contigo y luego decides. Agenda tu asesoría sin costo.',
  alternates: { canonical: 'https://rfn.mx/iva-7-resico' },
  openGraph: {
    title: 'IVA al 7% en RESICO 2027: ¿te conviene? | RFN',
    description:
      'Calcula si la opción de IVA al 7% para RESICO te conviene en 2027. Hacemos cuentas contigo y luego decides. Agenda tu asesoría sin costo.',
    url: 'https://rfn.mx/iva-7-resico',
    siteName: 'Respaldo Fiscal de Negocios',
    type: 'website',
    locale: 'es_MX',
  },
}

const PREGUNTAS = [
  {
    pregunta: '¿El IVA baja de 16% a 7%?',
    respuesta:
      'No. A tu cliente le sigues cobrando el IVA normal. El 7% es una forma opcional de calcular lo que pagas al SAT si estás en RESICO.',
  },
  {
    pregunta: '¿Qué pasa con el IVA de mis gastos?',
    respuesta:
      'Con esta opción no lo puedes restar. Si compras mucho con IVA, lo más probable es que te convenga seguir como estás.',
  },
  { pregunta: '¿Puedo cambiarme a medio año?', respuesta: 'No. La opción se toma por todo el año.' },
  { pregunta: '¿La asesoría tiene costo?', respuesta: 'No. Hacemos las cuentas contigo y después tú decides.' },
]

export default function Page() {
  return (
    <Escena>
      <Header pagina="/iva-7-resico" />
      <main>
        <IvaProvider>
          <IvaHero />
          <PhraseSection
            fragmentos={[
              '¿Te dijeron que no hay estrategia para el IVA? ',
              'Ahora ya la hay. ',
              'A muchas empresas de servicios ',
              'y de software les puede convenir. ',
              'A otras, no.',
            ]}
            remate={'Primero haz cuentas.'}
            fondo="var(--color-surface)"
          />
          <IvaMedidor />
        </IvaProvider>
        <IvaCartas />
        <Faq preguntas={PREGUNTAS} />
        <Contact
          titulo={'Hacemos cuentas y luego decides.'}
          texto={'La asesoría no tiene costo.'}
          boton={'Agenda tu asesoría sin costo'}
          motivos={['Si me conviene el IVA al 7%', 'Un despacho que me respalde', 'Ponerme al día con el SAT']}
        />
      </main>
      <Footer />
    </Escena>
  )
}
