import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'IVA al 7% para RESICO 2027 | Respaldo Fiscal de Negocios',
  description:
    'Descubre si te conviene la opción del IVA al 7% en RESICO para 2027. Calculadora y asesoría fiscal en Monterrey.',
}

export default function IvaResico() {
  redirect('/')
}
