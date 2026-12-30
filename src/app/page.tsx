import type { Metadata } from 'next'
import { Escena } from '@/components/efectos/Escena'
import { Header } from '@/components/sections/Header'
import { Hero } from '@/components/sections/Hero'
import { PhraseSection } from '@/components/sections/PhraseSection'
import { WhatBringsYou } from '@/components/sections/WhatBringsYou'
import { Calculator } from '@/components/sections/Calculator'
import { FiscalRadar } from '@/components/sections/FiscalRadar'
import { Services } from '@/components/sections/Services'
import { Founder } from '@/components/sections/Founder'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'Despacho contable y fiscal en Monterrey | RFN',
  description:
    'Vigilamos tu situación fiscal y te avisamos antes de que sea un problema. Contabilidad, impuestos y estados financieros para pymes. Agenda una asesoría.',
  alternates: { canonical: 'https://rfn.mx' },
  openGraph: {
    title: 'Despacho contable y fiscal en Monterrey | RFN',
    description:
      'Vigilamos tu situación fiscal y te avisamos antes de que sea un problema. Contabilidad, impuestos y estados financieros para pymes. Agenda una asesoría.',
    url: 'https://rfn.mx',
    siteName: 'Respaldo Fiscal de Negocios',
    type: 'website',
    locale: 'es_MX',
  },
}

export default function Page() {
  return (
    <Escena>
      <Header pagina="/" />
      <main>
        <Hero />
        <PhraseSection
          fragmentos={[
            'Como dueño ves ventas, ',
            'marketing, clientes ',
            'y operación. ',
            'Además te toca ',
            'cuidar las finanzas ',
            'y perseguir a tu contador. ',
          ]}
          remate={'No tendría que ser así.'}
        />
        <WhatBringsYou />
        <Calculator />
        <FiscalRadar />
        <Services />
        <Founder />
        <Contact
          principal
          titulo={'Tú atiende tu negocio.'}
          texto={'Nosotros te respaldamos.'}
          boton={'Agenda una asesoría'}
          motivos={['Un despacho que me respalde', 'Si me conviene el IVA al 7%', 'Ponerme al día con el SAT']}
        />
      </main>
      <Footer />
    </Escena>
  )
}
