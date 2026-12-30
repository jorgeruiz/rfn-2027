import type { Metadata } from 'next'
import { Escena } from '@/components/efectos/Escena'
import { Header } from '@/components/sections/Header'
import { SatSenales } from '@/components/sections/SatSenales'
import { PhraseSection } from '@/components/sections/PhraseSection'
import { SatQuita } from '@/components/sections/SatQuita'
import { SatSello } from '@/components/sections/SatSello'
import { SatPasos } from '@/components/sections/SatPasos'
import { Faq } from '@/components/sections/Faq'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'Ponte al día con el SAT en 2027 | RFN',
  description:
    'Regulariza adeudos fiscales de 2025 o antes sin multas ni recargos, si cumples los requisitos. Revisamos tu situación. Agenda tu revisión fiscal.',
  alternates: { canonical: 'https://rfn.mx/ponte-al-dia-sat' },
  openGraph: {
    title: 'Ponte al día con el SAT en 2027 | RFN',
    description:
      'Regulariza adeudos fiscales de 2025 o antes sin multas ni recargos, si cumples los requisitos. Revisamos tu situación. Agenda tu revisión fiscal.',
    url: 'https://rfn.mx/ponte-al-dia-sat',
    siteName: 'Respaldo Fiscal de Negocios',
    type: 'website',
    locale: 'es_MX',
  },
}

const PREGUNTAS = [
  {
    pregunta: '¿Me perdonan el impuesto que debo?',
    respuesta:
      'No. El impuesto y su actualización sí se pagan. Lo que se puede quitar son multas, recargos y gastos de ejecución.',
  },
  { pregunta: '¿Qué años entran?', respuesta: 'Adeudos fiscales federales de 2025 o de años anteriores.' },
  {
    pregunta: 'Ya me restringieron el sello, ¿qué hago?',
    respuesta: 'Contáctanos cuanto antes. Primero revisamos la causa, porque de ella depende el trámite que sigue.',
  },
]

export default function Page() {
  return (
    <Escena>
      <Header pagina="/ponte-al-dia-sat" />
      <main>
        <SatSenales />
        <PhraseSection
          fragmentos={[
            'Revisamos tu situación fiscal, ',
            'te ayudamos a regularizarte ',
            'y trabajamos desde la prevención ',
            'para que no vuelva a pasar.',
          ]}
          remate={'No esperes al SAT.'}
          origen="30%"
          fondo="var(--color-ink)"
        />
        <SatQuita />
        <SatSello />
        <SatPasos />
        <Faq pegada preguntas={PREGUNTAS} />
        <Contact
          titulo={'Revisemos tu situación antes que el SAT.'}
          texto={'Te decimos si cumples los requisitos y qué sigue.'}
          boton={'Agenda tu revisión fiscal'}
          motivos={['Ponerme al día con el SAT', 'Un despacho que me respalde', 'Si me conviene el IVA al 7%']}
        />
      </main>
      <Footer />
    </Escena>
  )
}
