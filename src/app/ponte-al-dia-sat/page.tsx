import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Ponte al día con el SAT | Respaldo Fiscal de Negocios',
  description:
    'Regulariza tu situación fiscal con el SAT. Programa de regularización 2027 sin multas ni recargos. Asesoría en Monterrey.',
}

export default function PonteAlDia() {
  redirect('/')
}
