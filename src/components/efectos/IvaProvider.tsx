'use client'

import { createContext, useContext } from 'react'
import { useIva } from './useIva'

const Contexto = createContext<ReturnType<typeof useIva> | null>(null)

/** Comparte la calculadora entre el hero y el medidor de la landing de IVA. */
export function IvaProvider({ children }: { children: React.ReactNode }) {
  return <Contexto.Provider value={useIva()}>{children}</Contexto.Provider>
}

export function useIvaCompartido() {
  const iva = useContext(Contexto)
  if (!iva) throw new Error('useIvaCompartido necesita IvaProvider')
  return iva
}
