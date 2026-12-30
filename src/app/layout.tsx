import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import { JsonLd } from '@/components/JsonLd'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://rfn.mx'),
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-MX" className={outfit.variable}>
      <body>
        <a href="#inicio" className="skip-link">
          Ir al contenido
        </a>
        {children}
        <JsonLd />
      </body>
    </html>
  )
}
