/** Mantém a tela acesa enquanto alguém precisar dela: ela só é solta quando o último sai. */
export function createAwake(tell: (on: boolean) => void): () => () => void {
  const holders = new Set<symbol>()
  let isOn = false
  // Espera a troca de página terminar, para não soltar a tela entre quem sai e quem entra.
  const settle = () =>
    queueMicrotask(() => {
      const isNeeded = holders.size > 0
      if (isNeeded === isOn) return
      isOn = isNeeded
      tell(isNeeded)
    })
  return () => {
    const holder = Symbol('tela acesa')
    holders.add(holder)
    settle()
    return () => {
      holders.delete(holder)
      settle()
    }
  }
}
