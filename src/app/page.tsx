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

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PhraseSection />
        <WhatBringsYou />
        <Calculator />
        <FiscalRadar />
        <Services />
        <Founder />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
