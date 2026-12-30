import type { Metadata } from 'next'
import { Outfit, JetBrains_Mono } from 'next/font/google'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { JsonLd } from '@/components/JsonLd'
import './globals.css'

const heading = Outfit({ subsets: ['latin'], weight: ['700'], variable: '--font-heading' })
const body = Outfit({ subsets: ['latin'], variable: '--font-body' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Despacho Contable en Monterrey | Respaldo Fiscal de Negocios',
  description:
    'Despacho contable y fiscal para empresas en Monterrey. Contabilidad mensual, planeación fiscal, nómina, auditoría y formalización empresarial desde la prevención.',
  metadataBase: new URL('https://rfn.mx'),
  openGraph: {
    siteName: 'Respaldo Fiscal de Negocios',
    type: 'website',
    locale: 'es_MX',
    images: [{ url: '/og-default.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
  alternates: {
    canonical: 'https://rfn.mx',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${heading.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a href="#inicio" className="skip-link">
          Ir al contenido
        </a>
        <SmoothScroll>{children}</SmoothScroll>
        <JsonLd />
      </body>
    </html>
  )
}
