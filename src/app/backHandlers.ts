import { useEffect, useRef } from 'react'

type Handler = () => void

const handlers: Handler[] = []

/** Fecha a camada aberta mais recente (folha, diálogo). Devolve false se não havia nenhuma. */
export function runTopBackHandler(): boolean {
  const top = handlers[handlers.length - 1]
  if (!top) return false
  top()
  return true
}

/** Enquanto `active`, o botão voltar do aparelho chama `onBack` em vez de navegar. */
export function useBackHandler(active: boolean, onBack: Handler): void {
  const latest = useRef(onBack)
  useEffect(() => {
    latest.current = onBack
  })

  useEffect(() => {
    if (!active) return
    const handler: Handler = () => latest.current()
    handlers.push(handler)
    return () => {
      const index = handlers.lastIndexOf(handler)
      if (index >= 0) handlers.splice(index, 1)
    }
  }, [active])
}
